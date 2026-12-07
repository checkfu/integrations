import { webhooks } from "./generated/webhooks.js"
import { decodeHex, decodeStandardSigningSecret, encodeBase64, encodeHex, isFreshTimestamp, signHmacSha256, signedBytes, standardSignatureLimit, verifyStandardDelivery } from "./signatures.js"

import { endpointSignature, signatureHeaders } from "./webhook-protocols.js"

export { webhooks }

export type NativeWebhookId = keyof typeof webhooks
export type WebhookRequest = { readonly headers: Headers; readonly body: Uint8Array }
export type WebhookSecrets = string | readonly string[]

type EndpointProtocol = "svix-hmac" | "polar-hmac" | "stripe-hmac" | "paddle-hmac"
type AccountProtocol = "github-hmac" | "linear-hmac" | "notion-hmac"

export interface WebhookDefinition {
  readonly name: string
  readonly protocol: AccountProtocol | EndpointProtocol
  readonly setup: "generate" | "import" | "challenge"
}

type AuthFailure = "secret" | "signature" | "timestamp"
type AuthResult = { readonly id: string | null } | AuthFailure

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
const decoder = new TextDecoder("utf-8", { fatal: true })
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu
const endpointId = /^[a-z\d_-]{1,256}$/iu

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

function parsePayload(body: Uint8Array): unknown {
  try {
    return JSON.parse(decoder.decode(body))
  } catch {
    return null
  }
}

function nonempty(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null
}

function normalizedUuid(value: unknown): string | null {
  return typeof value === "string" && uuid.test(value) ? value.toLowerCase() : null
}

export function readNotionChallenge(body: Uint8Array): string | null {
  const data = parsePayload(body)
  if (!isRecord(data) || Object.keys(data).length !== 1) return null
  const token = data.verification_token
  return typeof token === "string" && /^[A-Za-z0-9_-]{20,512}$/u.test(token) ? token : null
}

function eventName(type: string | null, action: string | null): string | null {
  return type === null || action === null ? type : `${type}.${action}`
}

function readGitHubEvent(data: Readonly<Record<string, unknown>>, headers: Headers, id: string | null): VerifiedWebhook {
  const repository = isRecord(data.repository) ? data.repository.id : null
  const account = typeof repository === "number" && Number.isSafeInteger(repository) && repository > 0 ? String(repository) : null
  const action = nonempty(data.action)
  const pullRequest = isRecord(data.pull_request) && !("comment" in data || "review" in data || "thread" in data)
  const issue = isRecord(data.issue) && !("comment" in data || "pull_request" in data)
  const event = action === null ? null : eventName(pullRequest ? "pull_request" : issue ? "issues" : null, action)
  const claimed = { event: eventName(headers.get("x-github-event"), action), id: headers.get("x-github-delivery") }
  return { ok: true, proof: "signature", id, account, event, claimed, payload: data }
}

async function readLinearEvent(data: Readonly<Record<string, unknown>>, headers: Headers, nowMs: number): Promise<WebhookVerification> {
  const { webhookTimestamp, ...event } = data
  if (typeof webhookTimestamp !== "number" || !Number.isSafeInteger(webhookTimestamp) ||
    !(Math.abs(nowMs - webhookTimestamp) <= 60_000)) return { ok: false, reason: "timestamp" }
  // The transport's delivery ID is outside the MAC. Use the signed event excluding its send time.
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(JSON.stringify(event)))
  const type = nonempty(event.type)
  const action = nonempty(event.action)
  return {
    ok: true,
    proof: "signature",
    id: encodeHex(new Uint8Array(digest)),
    account: normalizedUuid(event.organizationId),
    event: type === null || action === null ? null : eventName(type, action),
    claimed: { event: null, id: headers.get("linear-delivery") },
    payload: data,
  }
}

async function verifyTimedBody(
  protocol: keyof typeof endpointSignature,
  { body, headers }: WebhookRequest,
  key: Uint8Array<ArrayBuffer>,
  nowMs: number,
): Promise<AuthResult> {
  const definition = endpointSignature[protocol]
  const header = headers.get(definition.header)
  if (header === null || header.length > 1024) return "signature"
  const fields = header.split(definition.separator).flatMap(part => {
    const field = part.trim()
    const equals = field.indexOf("=")
    return equals < 0 ? [] : [[field.slice(0, equals), field.slice(equals + 1)] as const]
  })
  const times = fields.filter(([name]) => name === definition.time).map(([, value]) => value)
  const [time] = times
  if (times.length !== 1 || time === undefined || !isFreshTimestamp(time, definition.tolerance, nowMs)) return "timestamp"
  const message = signedBytes(time + definition.join, body)
  const mac = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["verify"])
  for (const [name, signature] of fields) {
    const value = name === definition.signature ? decodeHex(signature, 32) : null
    if (value !== null && await crypto.subtle.verify("HMAC", mac, value, message)) return { id: null }
  }
  return "signature"
}

function prefixedStandardSecret(secret: string) {
  return secret.startsWith("whsec_") ? decodeStandardSigningSecret(secret) : null
}

function isNativeWebhookId(source: string): source is NativeWebhookId {
  return Object.hasOwn(webhooks, source)
}

export function isWebhookEndpointSecret(source: string, secret: string): boolean {
  if (!isNativeWebhookId(source) || !/^[!-~]{16,512}$/u.test(secret)) return false
  const { protocol } = webhooks[source]
  if (protocol === "svix-hmac") return prefixedStandardSecret(secret) !== null
  if (protocol === "polar-hmac") return secret.startsWith("whsec_") || secret.startsWith("polar_whs_")
  if (protocol === "stripe-hmac") return secret.startsWith("whsec_")
  return protocol === "paddle-hmac" && secret.startsWith("pdl_ntfset_")
}

async function authenticateStandard(
  { body, headers }: WebhookRequest,
  key: Uint8Array<ArrayBuffer>,
  prefix: string,
  nowMs: number,
  endpoint: boolean,
): Promise<AuthResult> {
  const id = headers.get(prefix + "id")
  if (id === null || (endpoint && !endpointId.test(id))) return "signature"
  const rejected = await verifyStandardDelivery(body, {
    id,
    timestamp: headers.get(prefix + "timestamp"),
    signatures: headers.get(prefix + "signature"),
  }, key, nowMs, 300)
  return rejected ?? { id }
}

async function authenticateEndpoint(
  source: NativeWebhookId,
  protocol: EndpointProtocol,
  request: WebhookRequest,
  secret: string,
  nowMs: number,
): Promise<AuthResult> {
  if (!isWebhookEndpointSecret(source, secret)) return "secret"
  if (protocol === "stripe-hmac" || protocol === "paddle-hmac") {
    return verifyTimedBody(protocol, request, encoder.encode(secret), nowMs)
  }
  const key = prefixedStandardSecret(secret)
  if (protocol === "svix-hmac") {
    return key === null ? "secret" : authenticateStandard(request, key, "svix-", nowMs, true)
  }
  if (key !== null) {
    const result = await authenticateStandard(request, key, "webhook-", nowMs, true)
    if (result !== "signature") return result
  }
  // Legacy Polar endpoints use the literal UTF-8 secret as key material.
  return authenticateStandard(request, encoder.encode(secret), "webhook-", nowMs, true)
}

async function authenticateAccount(
  protocol: AccountProtocol,
  { headers, body }: WebhookRequest,
  secret: string,
): Promise<AuthResult> {
  if (secret === "") return "secret"
  const signature = headers.get(signatureHeaders[protocol])
  if (signature === null || (protocol !== "linear-hmac" && !signature.startsWith("sha256="))) return "signature"
  const hex = protocol === "linear-hmac" ? signature : signature.slice("sha256=".length)
  const mac = decodeHex(hex, 32)
  if (mac === null) return "signature"
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"])
  if (!await crypto.subtle.verify("HMAC", key, mac, new Uint8Array(body))) return "signature"
  return { id: protocol === "github-hmac" ? hex.toLowerCase() : null }
}

async function withSecrets(
  secrets: WebhookSecrets,
  authenticate: (secret: string) => Promise<AuthResult>,
): Promise<AuthResult> {
  let failure: AuthFailure = "secret"
  for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
    const result = await authenticate(secret)
    if (typeof result !== "string") return result
    if (result === "timestamp" || (failure === "secret" && result === "signature")) failure = result
  }
  return failure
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
    return key === null ? "secret" : authenticateStandard(request, key, "webhook-", nowMs, false)
  })
  if (typeof authenticated === "string") return { ok: false, reason: authenticated }
  return {
    ok: true, proof: "signature", id: authenticated.id, account: null, event: null,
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
  if (!isNativeWebhookId(source)) return { ok: false, reason: "unknown_source" }
  const { protocol } = webhooks[source]
  const authenticated = await withSecrets(secrets, secret => {
    switch (protocol) {
      case "github-hmac":
      case "linear-hmac":
      case "notion-hmac":
        return authenticateAccount(protocol, request, secret)
      default:
        return authenticateEndpoint(source, protocol, request, secret, nowMs)
    }
  })
  if (typeof authenticated === "string") return { ok: false, reason: authenticated }
  const payload = parsePayload(request.body)
  if (!isRecord(payload)) return { ok: false, reason: "malformed" }
  if (protocol === "github-hmac") return readGitHubEvent(payload, request.headers, authenticated.id)
  if (protocol === "linear-hmac") return readLinearEvent(payload, request.headers, nowMs)
  if (protocol === "notion-hmac") {
    return {
      ok: true, proof: "signature", id: normalizedUuid(payload.id), account: normalizedUuid(payload.workspace_id),
      event: nonempty(payload.type), claimed: unclaimed, payload,
    }
  }
  const paddle = protocol === "paddle-hmac"
  const bodyId = nonempty(paddle ? payload.event_id : payload.id)
  return {
    ok: true, proof: "signature",
    id: authenticated.id ?? (bodyId !== null && endpointId.test(bodyId) ? bodyId : null),
    account: null, event: nonempty(paddle ? payload.event_type : payload.type), claimed: unclaimed, payload,
  }
}
