import { triggers } from "./generated/triggers.ts"
import { decodeBase64, isFreshTimestamp, signedBytes } from "./signatures.ts"

export { triggers }

export interface TriggerDefinition {
  readonly name: string
  readonly protocol: "standard-webhooks"
  readonly toleranceSeconds: number
}

/** Returns the authenticated delivery ID. Use it with the binding ID as an idempotency key. */
export async function verifyWebhookDelivery(
  body: Uint8Array,
  headers: Headers,
  secret: string,
  nowMs = Date.now(),
): Promise<string | null> {
  const id = headers.get("webhook-id")
  const timestamp = headers.get("webhook-timestamp")
  const signatures = headers.get("webhook-signature")
  if (
    id === null || !/^[A-Za-z0-9_-]{1,128}$/u.test(id) ||
    timestamp === null || !isFreshTimestamp(timestamp, triggers.webhook.toleranceSeconds, nowMs) ||
    signatures === null || signatures.length > 1024 ||
    !secret.startsWith("whsec_")
  ) {
    return null
  }
  const bytes = decodeBase64(secret.slice("whsec_".length))
  if (bytes === null || bytes.length < 24 || bytes.length > 64) return null
  const key = await crypto.subtle.importKey("raw", bytes, { name: "HMAC", hash: "SHA-256" }, false, ["verify"])
  const message = signedBytes(`${id}.${timestamp}.`, body)
  for (const signature of signatures.split(/\s+/u)) {
    const value = signature.startsWith("v1,") ? decodeBase64(signature.slice(3)) : null
    if (value?.length === 32 && await crypto.subtle.verify("HMAC", key, value, message)) return id
  }
  return null
}
