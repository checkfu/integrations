import { webhooks } from "./generated/webhooks.js"
import { decodeHex, encodeHex } from "./signatures.js"

export { webhooks }

export type NativeWebhookId = keyof typeof webhooks

export interface WebhookDefinition {
  readonly name: string
  readonly protocol: "github-hmac" | "linear-hmac" | "notion-hmac"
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
} as const satisfies Record<NativeWebhookId, string>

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

/** Verify exact bytes and return only the authenticated data needed to select and deduplicate a trigger. */
export async function verifyNativeWebhook(
  source: NativeWebhookId,
  body: Uint8Array,
  headers: Headers,
  secret: string,
  nowMs = Date.now(),
): Promise<WebhookReceipt> {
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
