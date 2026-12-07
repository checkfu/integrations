import { webhooks } from "./generated/webhooks.js"
import { decodeBase64, decodeHex, encodeHex, isFreshTimestamp, signedBytes, verifyStandardDelivery } from "./signatures.js"

export { webhooks }

export type NativeWebhookId = keyof typeof webhooks

type EndpointProtocol = "svix-hmac" | "polar-hmac" | "stripe-hmac" | "paddle-hmac"
type AccountProtocol = "github-hmac" | "linear-hmac" | "notion-hmac"

/** The verifier used a destination-specific secret for providers without a signed account field. */
export const WEBHOOK_ENDPOINT_ACCOUNT = "endpoint"

export interface WebhookDefinition {
  readonly name: string
  readonly protocol: AccountProtocol | EndpointProtocol
  readonly setup: "generate" | "import" | "challenge"
  readonly events: ReadonlyArray<string>
}

export type WebhookReceipt =
  | { readonly type: "invalid" | "ignored" }
  | { readonly type: "event"; readonly id: string; readonly account: string; readonly event: string }

const invalid = { type: "invalid" } as const
const ignored = { type: "ignored" } as const
const encoder = new TextEncoder()
const decoder = new TextDecoder("utf-8", { fatal: true })
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

function parseObject(body: Uint8Array) {
  try {
    const value: unknown = JSON.parse(decoder.decode(body))
    return isRecord(value) ? value : null
  } catch {
    return null
  }
}

export function readNotionChallenge(body: Uint8Array): string | null {
  const data = parseObject(body)
  if (data === null || Object.keys(data).length !== 1) return null
  const token = data.verification_token
  return typeof token === "string" && /^[A-Za-z0-9_-]{20,512}$/u.test(token) ? token : null
}

const signatureHeaders = {
  github: "x-hub-signature-256",
  linear: "linear-signature",
  notion: "x-notion-signature",
} as const

function readGitHubEvent(data: Readonly<Record<string, unknown>>, id: string): WebhookReceipt {
  if (!isRecord(data.repository) || typeof data.repository.id !== "number" ||
    !Number.isSafeInteger(data.repository.id) || data.repository.id <= 0) return ignored
  const entity = isRecord(data.pull_request) ? "pull_request" : isRecord(data.issue) ? "issues" : null
  if (entity === null || (data.action !== "opened" && data.action !== "closed")) return ignored
  return { type: "event", id, account: String(data.repository.id), event: `${entity}.${data.action}` }
}

async function readLinearEvent(data: Readonly<Record<string, unknown>>, nowMs: number): Promise<WebhookReceipt> {
  const { webhookTimestamp, ...event } = data
  if (typeof webhookTimestamp !== "number" || !Number.isSafeInteger(webhookTimestamp) ||
    Math.abs(nowMs - webhookTimestamp) > 60_000) return invalid
  if (event.type !== "Issue" || (event.action !== "create" && event.action !== "update") ||
    typeof event.organizationId !== "string" || !uuid.test(event.organizationId)) return ignored
  // The transport's delivery ID is outside the MAC. Use the signed event excluding its send time.
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(JSON.stringify(event)))
  return {
    type: "event",
    id: encodeHex(new Uint8Array(digest)),
    account: event.organizationId.toLowerCase(),
    event: `Issue.${event.action}`,
  }
}

function readNotionEvent(data: Readonly<Record<string, unknown>>): WebhookReceipt {
  if (typeof data.id !== "string" || !uuid.test(data.id) ||
    typeof data.workspace_id !== "string" || !uuid.test(data.workspace_id) ||
    (data.type !== "page.created" && data.type !== "page.content_updated")) return ignored
  return {
    type: "event",
    id: data.id.toLowerCase(),
    account: data.workspace_id.toLowerCase(),
    event: data.type,
  }
}

const endpointSignature = {
  "stripe-hmac": { header: "stripe-signature", separator: ",", time: "t", signature: "v1", join: ".", tolerance: 300 },
  "paddle-hmac": { header: "paddle-signature", separator: ";", time: "ts", signature: "h1", join: ":", tolerance: 5 },
} as const

async function verifyTimedBody(
  protocol: keyof typeof endpointSignature,
  body: Uint8Array,
  headers: Headers,
  key: Uint8Array<ArrayBuffer>,
  nowMs: number,
): Promise<boolean> {
  const definition = endpointSignature[protocol]
  const header = headers.get(definition.header)
  if (header === null || header.length > 1024) return false
  const fields = header.split(definition.separator).flatMap(part => {
    const field = part.trim()
    const equals = field.indexOf("=")
    return equals < 0 ? [] : [[field.slice(0, equals), field.slice(equals + 1)] as const]
  })
  const times = fields.filter(([name]) => name === definition.time).map(([, value]) => value)
  const [time] = times
  if (times.length !== 1 || time === undefined || !isFreshTimestamp(time, definition.tolerance, nowMs)) return false
  const message = signedBytes(time + definition.join, body)
  const mac = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["verify"])
  for (const [name, signature] of fields) {
    const value = name === definition.signature && signature !== undefined ? decodeHex(signature, 32) : null
    if (value !== null && await crypto.subtle.verify("HMAC", mac, value, message)) return true
  }
  return false
}

function standardSecret(secret: string) {
  const raw = secret.startsWith("whsec_") ? decodeBase64(secret.slice("whsec_".length)) : null
  return raw !== null && raw.length >= 24 && raw.length <= 64 ? raw : null
}

export function isWebhookEndpointSecret(source: NativeWebhookId, secret: string): boolean {
  const { protocol } = webhooks[source]
  if (!/^[!-~]{16,512}$/u.test(secret)) return false
  if (protocol === "svix-hmac") {
    return standardSecret(secret) !== null
  }
  if (protocol === "polar-hmac") return secret.startsWith("whsec_") || secret.startsWith("polar_whs_")
  if (protocol === "stripe-hmac") return secret.startsWith("whsec_")
  return protocol === "paddle-hmac" && secret.startsWith("pdl_ntfset_")
}

async function verifyEndpointWebhook(
  source: NativeWebhookId,
  protocol: EndpointProtocol,
  body: Uint8Array,
  headers: Headers,
  secret: string,
  nowMs: number,
): Promise<WebhookReceipt> {
  if (!isWebhookEndpointSecret(source, secret)) return invalid
  let authenticatedId: string | null = null
  if (protocol === "svix-hmac" || protocol === "polar-hmac") {
    const prefix = protocol === "svix-hmac" ? "svix-" : "webhook-"
    const id = headers.get(prefix + "id")
    if (id === null || !/^[a-z\d_-]{1,256}$/iu.test(id)) return invalid
    const fields = {
      id,
      timestamp: headers.get(prefix + "timestamp"),
      signatures: headers.get(prefix + "signature"),
    }
    const standard = standardSecret(secret)
    if (standard !== null) {
      authenticatedId = await verifyStandardDelivery(body, fields, standard, nowMs, 300)
    }
    // Polar also supports secrets issued before it switched to base64 key material.
    if (authenticatedId === null && protocol === "polar-hmac") {
      authenticatedId = await verifyStandardDelivery(body, fields, encoder.encode(secret), nowMs, 300)
    }
    if (authenticatedId === null) return invalid
  } else if (!await verifyTimedBody(protocol, body, headers, encoder.encode(secret), nowMs)) {
    return invalid
  }

  const payload = parseObject(body)
  if (payload === null) return invalid
  const event = protocol === "paddle-hmac" ? payload.event_type : payload.type
  const id = authenticatedId ?? (protocol === "paddle-hmac" ? payload.event_id : payload.id)
  const events: ReadonlyArray<string> = webhooks[source].events
  if (typeof event !== "string" || !events.includes(event) ||
    typeof id !== "string" || !/^[a-z\d_-]{1,256}$/iu.test(id)) return ignored
  return { type: "event", id, account: WEBHOOK_ENDPOINT_ACCOUNT, event }
}

/** Verify exact bytes and return only the authenticated data needed to select and deduplicate a trigger. */
export async function verifyNativeWebhook(
  source: NativeWebhookId,
  body: Uint8Array,
  headers: Headers,
  secret: string,
  nowMs = Date.now(),
): Promise<WebhookReceipt> {
  if (source !== "github" && source !== "linear" && source !== "notion") {
    return verifyEndpointWebhook(source, webhooks[source].protocol, body, headers, secret, nowMs)
  }
  const signature = headers.get(signatureHeaders[source])
  if (signature === null || (source !== "linear" && !signature.startsWith("sha256="))) return invalid
  const hex = source === "linear" ? signature : signature.slice("sha256=".length)
  const bytes = decodeHex(hex, 32)
  if (bytes === null || secret === "") return invalid
  const mac = await crypto.subtle.importKey(
    "raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"],
  )
  if (!await crypto.subtle.verify("HMAC", mac, bytes, new Uint8Array(body))) return invalid
  const data = parseObject(body)
  if (data === null) return invalid
  switch (source) {
    // GitHub signs the body, not delivery metadata. The verified signature is stable on redelivery.
    case "github": return readGitHubEvent(data, hex.toLowerCase())
    case "linear": return readLinearEvent(data, nowMs)
    case "notion": return readNotionEvent(data)
  }
}
