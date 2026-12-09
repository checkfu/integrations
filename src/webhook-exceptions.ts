import { webhooks } from "./generated/webhooks.js"
import type { VerifiedWebhook } from "./webhooks.js"
import { digestWebhookBody, eventName, nonempty } from "./webhook-values.js"

type Exception = (result: VerifiedWebhook, payload: Readonly<Record<string, unknown>>, signature: string | null, headers: Headers) =>
  VerifiedWebhook | Promise<VerifiedWebhook>

export const webhookExceptions = {
  github(result, payload, signature, headers) {
    const action = nonempty(payload.action)
    return { ...result, id: signature, claimed: { ...result.claimed, event: eventName(headers.get("x-github-event"), action) } }
  },
  async linear(result, payload, _signature, _headers) {
    // Preserve the exported callback for callers using the older interface.
    return { ...result, id: await digestWebhookBody(payload, webhooks.linear.idBodyTimestamp) }
  },
} satisfies Record<string, Exception>
