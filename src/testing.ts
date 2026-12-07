import { webhooks } from "./generated/webhooks.js"
import { decodeStandardSigningSecret, encodeBase64, encodeHex, signHmacSha256, signedBytes } from "./signatures.js"
import { endpointSignature, signatureHeaders } from "./webhook-protocols.js"
import { signStandardWebhook } from "./webhooks.js"
import type { NativeWebhookId, WebhookRequest } from "./webhooks.js"

const encoder = new TextEncoder()

/** Build a signed test delivery using the protocol of a supported webhook source. */
export async function signedRequest(
  source: NativeWebhookId | "webhook",
  payload: string | Uint8Array,
  secret: string,
  { nowMs = Date.now(), id = "delivery_example" }: { readonly nowMs?: number; readonly id?: string } = {},
): Promise<WebhookRequest> {
  const body = typeof payload === "string" ? encoder.encode(payload) : payload
  const timestampSeconds = Math.floor(nowMs / 1000)
  if (source !== "webhook" && !Object.hasOwn(webhooks, source)) throw new Error("Unknown webhook source.")
  const protocol = source === "webhook" ? "standard-webhooks" : webhooks[source].protocol

  if (protocol === "standard-webhooks" || protocol === "svix-hmac" || protocol === "polar-hmac") {
    const prefix = protocol === "svix-hmac" ? "svix-" : "webhook-"
    const signature = protocol === "polar-hmac" && (!secret.startsWith("whsec_") || decodeStandardSigningSecret(secret) === null)
      ? "v1," + encodeBase64(await signHmacSha256(encoder.encode(secret), signedBytes(`${id}.${timestampSeconds}.`, body)))
      : await signStandardWebhook({ id, timestampSeconds, payload: body, secrets: secret })
    return {
      body,
      headers: new Headers({
        [prefix + "id"]: id,
        [prefix + "timestamp"]: String(timestampSeconds),
        [prefix + "signature"]: signature,
      }),
    }
  }

  if (protocol === "stripe-hmac" || protocol === "paddle-hmac") {
    const spec = endpointSignature[protocol]
    const input = signedBytes(timestampSeconds + spec.join, body)
    const signature = encodeHex(await signHmacSha256(encoder.encode(secret), input))
    return {
      body,
      headers: new Headers({
        [spec.header]: `${spec.time}=${timestampSeconds}${spec.separator}${spec.signature}=${signature}`,
      }),
    }
  }

  const signature = encodeHex(await signHmacSha256(encoder.encode(secret), new Uint8Array(body)))
  return {
    body,
    headers: new Headers({
      [signatureHeaders[protocol]]: protocol === "linear-hmac" ? signature : "sha256=" + signature,
    }),
  }
}
