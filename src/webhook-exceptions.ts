import { encodeHex } from "./signatures.js"
import type { VerifiedWebhook } from "./webhooks.js"
import { eventName, isRecord, nonempty, normalizedUuid } from "./webhook-values.js"

const encoder = new TextEncoder()
type Exception = (result: VerifiedWebhook, payload: Readonly<Record<string, unknown>>, signature: string | null, headers: Headers) =>
  VerifiedWebhook | Promise<VerifiedWebhook>

export const webhookExceptions = {
  github(result, payload, signature, headers) {
    const repository = isRecord(payload.repository) ? payload.repository.id : null
    const account = typeof repository === "number" && Number.isSafeInteger(repository) && repository > 0 ? String(repository) : null
    const action = nonempty(payload.action)
    const pullRequest = isRecord(payload.pull_request) && !("comment" in payload || "review" in payload || "thread" in payload)
    const issue = isRecord(payload.issue) && !("comment" in payload || "pull_request" in payload)
    const event = action === null ? null : eventName(pullRequest ? "pull_request" : issue ? "issues" : null, action)
    return { ...result, id: signature, account, event, claimed: { ...result.claimed, event: eventName(headers.get("x-github-event"), action) } }
  },
  async linear(result, payload, _signature, _headers) {
    // The transport's delivery ID is outside the MAC. Use the signed event excluding its send time.
    const { webhookTimestamp: _, ...event } = payload
    const digest = await crypto.subtle.digest("SHA-256", encoder.encode(JSON.stringify(event)))
    const type = nonempty(event.type)
    const action = nonempty(event.action)
    return {
      ...result,
      id: encodeHex(new Uint8Array(digest)),
      account: normalizedUuid(event.organizationId),
      event: type === null || action === null ? null : eventName(type, action),
      // Linear's type comes from the signed body. Its unsigned event header is unnecessary.
      claimed: { ...result.claimed, event: null },
    }
  },
} satisfies Record<string, Exception>
