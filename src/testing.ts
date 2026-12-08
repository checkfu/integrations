import { webhooks } from "./generated/webhooks.js"
import { decodeStandardSigningSecret } from "./signatures.js"
import { signHmacRequest } from "./webhook-hmac.js"
import { signStandardWebhook } from "./webhooks.js"
import type { NativeWebhookId, WebhookDefinition, WebhookRequest } from "./webhooks.js"

const encoder = new TextEncoder()

/** Build a signed test delivery using the scheme of a supported webhook source. */
export async function signedRequest(
  source: NativeWebhookId | "webhook",
  payload: string | Uint8Array,
  secret: string,
  {
    nowMs = Date.now(),
    id = "delivery_example",
    receiverUrl,
  }: {
    readonly nowMs?: number
    readonly id?: string
    readonly receiverUrl?: string
  } = {},
): Promise<WebhookRequest> {
  const body = typeof payload === "string" ? encoder.encode(payload) : payload
  if (source !== "webhook" && !Object.hasOwn(webhooks, source)) throw new Error("Unknown webhook source.")
  const definition: WebhookDefinition | undefined = source === "webhook" ? undefined : webhooks[source]
  if (definition?.sharedToken !== undefined) throw new Error("This webhook uses a shared token.")
  const spec = definition?.verify.find(
    spec =>
      spec.type !== "standard_webhooks" ||
      (secret.startsWith("whsec_") && decodeStandardSigningSecret(secret) !== null),
  )
  if (spec?.type === "ed25519") throw new Error("An Ed25519 fixture needs an independent private signing key.")
  if (spec !== undefined && spec.type !== "standard_webhooks") {
    return signHmacRequest(spec, body, secret, nowMs, id, definition?.fields.id, receiverUrl)
  }
  const timestampSeconds = Math.floor(nowMs / 1000)
  const signature = await signStandardWebhook({ id, timestampSeconds, payload: body, secrets: secret })
  return {
    body,
    headers: new Headers({
      "webhook-id": id,
      "webhook-timestamp": String(timestampSeconds),
      "webhook-signature": signature,
    }),
  }
}
