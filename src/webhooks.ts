import type { EventVerifier } from "./definition.js"
import { webhooks } from "./generated/webhooks.js"
import { decodeStandardSigningSecret, encodeBase64, signHmacSha256, signedBytes, standardSignatureLimit, verifyStandardDelivery } from "./signatures.js"
import { webhookExceptions } from "./webhook-exceptions.js"
import { verifyHmac } from "./webhook-hmac.js"
import type { HmacVerifier, SignatureResult } from "./webhook-hmac.js"
import { isOpaqueId, isRecord, nonempty, normalizedUuid, parsePayload, readValue, renderValue } from "./webhook-values.js"

export { webhookExceptions } from "./webhook-exceptions.js"
export { webhooks }

export type NativeWebhookId = keyof typeof webhooks
export type WebhookRequest = { readonly headers: Headers; readonly body: Uint8Array }
export type WebhookSecrets = string | readonly string[]

type LegacyProtocol = "github-hmac" | "linear-hmac" | "notion-hmac" | "svix-hmac" | "polar-hmac" | "stripe-hmac" | "paddle-hmac"

export interface WebhookAdapter {
  readonly protocol?: LegacyProtocol
  readonly setup: "generate" | "import" | "challenge"
  readonly secretPrefixes?: readonly string[]
}

export type WebhookFieldFormat = "uuid" | "opaque_id"
type WebhookFields = Readonly<Partial<Record<"event" | "id" | "account" | "claimedEvent" | "claimedId", string>>>

export interface WebhookDefinition extends WebhookAdapter {
  readonly name: string
  readonly verify: readonly (HmacVerifier | (EventVerifier & { readonly type: "standard_webhooks" }))[]
  readonly fields: WebhookFields
  readonly bodyFormats?: readonly ("json" | "form")[]
  readonly fieldFormats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>
}

type AuthFailure = "secret" | "signature" | "timestamp"

export type VerifiedWebhook = {
  readonly ok: true
  readonly proof: "signature"
  readonly event: string | null
  readonly id: string | null
  readonly account: string | null
  readonly claimed: { readonly event: string | null; readonly id: string | null }
  readonly payload: unknown
}
export type WebhookVerification = VerifiedWebhook | {
  readonly ok: false
  readonly reason: "unknown_source" | "malformed" | AuthFailure
}

const unclaimed = Object.freeze({ event: null, id: null })
const encoder = new TextEncoder()
export function readNotionChallenge(body: Uint8Array): string | null {
  const data = parsePayload(body)
  if (!isRecord(data) || Object.keys(data).length !== 1) return null
  const token = data.verification_token
  return typeof token === "string" && /^[A-Za-z0-9_-]{20,512}$/u.test(token) ? token : null
}

function nativeWebhook(source: string): WebhookDefinition | undefined {
  return Object.hasOwn(webhooks, source) ? webhooks[source as NativeWebhookId] : undefined
}

export function isWebhookEndpointSecret(source: string, secret: string): boolean {
  const definition = nativeWebhook(source)
  const prefixes = definition?.secretPrefixes
  if (definition === undefined || prefixes === undefined || !/^[!-~]{16,512}$/u.test(secret) ||
    !prefixes.some(prefix => secret.startsWith(prefix))) return false
  return definition.verify.every(spec => spec.secret?.decode !== "base64" || decodeStandardSigningSecret(secret) !== null)
}

async function authenticateStandard(
  { body, headers }: WebhookRequest,
  key: Uint8Array<ArrayBuffer>,
  nowMs: number,
  tolerance: number,
): Promise<AuthFailure | null> {
  return verifyStandardDelivery(body, {
    id: headers.get("webhook-id"),
    timestamp: headers.get("webhook-timestamp"),
    signatures: headers.get("webhook-signature"),
  }, key, nowMs, tolerance)
}

async function authenticateNative(
  definition: WebhookDefinition,
  request: WebhookRequest,
  secret: string,
  nowMs: number,
): Promise<SignatureResult> {
  const id = definition.fields.id
  if (id?.startsWith("{header.") && definition.fieldFormats?.id === "opaque_id") {
    const delivery = renderValue(id, name => nonempty(readValue(name, request.headers, null)))
    if (delivery === null || !isOpaqueId(delivery)) return "signature"
  }
  let failure: AuthFailure = "secret"
  for (const spec of definition.verify) {
    if (spec.type === "standard_webhooks") {
      const key = secret.startsWith("whsec_") ? decodeStandardSigningSecret(secret) : null
      if (key === null) continue
      const result = await authenticateStandard(request, key, nowMs,
        typeof spec.tolerance_seconds === "number" ? spec.tolerance_seconds : 300)
      if (result === null) return { signature: null }
      if (result === "timestamp") return result
      failure = result
      continue
    }
    const result = await verifyHmac(spec, request, secret, nowMs)
    if (typeof result !== "string" || result === "timestamp") return result
    if (result === "signature") failure = result
  }
  return failure
}

async function withSecrets(
  secrets: WebhookSecrets,
  authenticate: (secret: string) => Promise<SignatureResult>,
): Promise<SignatureResult> {
  let failure: AuthFailure = "secret"
  for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
    const result = await authenticate(secret)
    if (typeof result !== "string") return result
    if (result === "timestamp" || (failure === "secret" && result === "signature")) failure = result
  }
  return failure
}

function formatField(value: string | null, format: WebhookFieldFormat | undefined): string | null {
  if (format === "uuid") return normalizedUuid(value)
  if (format === "opaque_id" && value !== null && !isOpaqueId(value)) return null
  return value
}

export type SignStandardWebhookInput = {
  readonly id: string
  readonly timestampSeconds: number
  readonly payload: string | Uint8Array
  readonly secrets: WebhookSecrets
}

export async function signStandardWebhook({ id, timestampSeconds, payload, secrets }: SignStandardWebhookInput): Promise<string> {
  if (id.trim() !== id || id === "" || /[.\r\n\0]/u.test(id)) throw new Error("Invalid webhook delivery id.")
  if (!Number.isSafeInteger(timestampSeconds) || timestampSeconds < 0) throw new Error("Invalid webhook timestamp.")

  const content = signedBytes(`${id}.${timestampSeconds}.`, typeof payload === "string" ? encoder.encode(payload) : payload)
  const signatures: string[] = []
  for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
    const key = decodeStandardSigningSecret(secret)
    if (key === null) throw new Error("Invalid webhook signing secret.")
    signatures.push("v1," + encodeBase64(await signHmacSha256(key, content)))
  }
  const header = signatures.join(" ")
  if (header === "" || header.length > standardSignatureLimit) throw new Error("Invalid number of webhook signing secrets.")
  return header
}

export function generateWebhookSecret(): string {
  return "whsec_" + encodeBase64(crypto.getRandomValues(new Uint8Array(32)))
}

/** Verify a Standard Webhooks delivery, including its signed opaque id. */
export async function verifyStandardWebhook(
  request: WebhookRequest,
  secrets: WebhookSecrets,
  { nowMs = Date.now() }: { readonly nowMs?: number } = {},
): Promise<WebhookVerification> {
  const authenticated = await withSecrets(secrets, async secret => {
    const key = decodeStandardSigningSecret(secret)
    if (key === null) return "secret"
    return await authenticateStandard(request, key, nowMs, 300) ?? { signature: null }
  })
  if (typeof authenticated === "string") return { ok: false, reason: authenticated }
  return {
    ok: true, proof: "signature", id: request.headers.get("webhook-id"), account: null, event: null,
    claimed: unclaimed, payload: parsePayload(request.body),
  }
}

/** Verify exact bytes. Only fields covered by the proof are returned as trusted metadata. */
export async function verifyWebhook(
  source: string,
  request: WebhookRequest,
  secrets: WebhookSecrets,
  { nowMs = Date.now() }: { readonly nowMs?: number } = {},
): Promise<WebhookVerification> {
  if (source === "webhook") return verifyStandardWebhook(request, secrets, { nowMs })
  const definition = nativeWebhook(source)
  if (definition === undefined) return { ok: false, reason: "unknown_source" }
  const authenticated = await withSecrets(secrets, async secret =>
    definition.secretPrefixes !== undefined && !isWebhookEndpointSecret(source, secret)
      ? "secret"
      : authenticateNative(definition, request, secret, nowMs))
  if (typeof authenticated === "string") return { ok: false, reason: authenticated }
  const payload = parsePayload(request.body, definition.bodyFormats?.includes("form"))
  if (!isRecord(payload)) return { ok: false, reason: "malformed" }
  const read = (field: keyof WebhookFields) => {
    const template = definition.fields[field]
    return template === undefined ? null : renderValue(template, name => nonempty(readValue(name, request.headers, payload)))
  }
  const result: VerifiedWebhook = {
    ok: true, proof: "signature", payload,
    id: formatField(read("id"), definition.fieldFormats?.id),
    account: formatField(read("account"), definition.fieldFormats?.account),
    event: read("event"),
    claimed: { event: read("claimedEvent"), id: read("claimedId") },
  }
  if (!Object.hasOwn(webhookExceptions, source)) return result
  return webhookExceptions[source as keyof typeof webhookExceptions](result, payload, authenticated.signature, request.headers)
}
