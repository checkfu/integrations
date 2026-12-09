import { apiRequest } from "./api.js"
import { matchesJsonFields } from "./channel-admission.js"
import type { CatalogChannelSource, ChannelMessage } from "./channel-messages.js"
import type { FormMessageLookup } from "./definition.js"
import { channel_form_lookup } from "./generated/channel-form-lookup.js"
import { readJson } from "./json-response.js"
import { bodyValue, nonempty } from "./webhook-values.js"
import { verifyWebhook } from "./webhooks.js"
import type { WebhookRequest, WebhookSecrets } from "./webhooks.js"

export type { FormMessageLookup } from "./definition.js"

type Recipient = { readonly account: string; readonly recipient: string }

interface PreparedFormMessageLookup extends Recipient {
  /** Untrusted form value. Use only for the configured resource lookup. */
  readonly resourceId: string
  readonly credential: string
  readonly request: Request
}

const lookupDefinitions: Readonly<Record<string, FormMessageLookup | undefined>> = channel_form_lookup

function ruleFor(source: CatalogChannelSource) {
  return typeof source === "string"
    ? Object.hasOwn(lookupDefinitions, source) ? lookupDefinitions[source] : undefined
    : source.reference.surfaces.channel?.form_message_lookup
}

function matching(value: unknown, pattern: string): value is string {
  if (typeof value !== "string" || value.length === 0 || value.length > 128) return false
  // Require a whole-value match, including when the pattern uses a final dollar anchor.
  return new RegExp(pattern, "u").exec(value)?.[0] === value
}

/** Verify the callback and prepare a bounded read using only the form's resource locator. */
export async function prepareFormMessageLookup(
  source: CatalogChannelSource, delivery: WebhookRequest, secret: WebhookSecrets,
  { account, recipient, receiverUrl }: Recipient & { readonly receiverUrl: string },
): Promise<PreparedFormMessageLookup | null> {
  const rule = ruleFor(source)
  if (rule === undefined || delivery.body.byteLength > 32 * 1024 ||
      !matching(account, rule.account_pattern) || !matching(recipient, rule.address_pattern)) return null
  const verified = await verifyWebhook(source, delivery, secret, { receiverUrl })
  if (!verified.ok || verified.proof !== "signature" || verified.payload !== null) return null
  const form = new URLSearchParams(new TextDecoder().decode(delivery.body))
  const [resourceId, duplicate] = form.getAll(rule.form_id)
  if (duplicate !== undefined || !matching(resourceId, rule.id_pattern) ||
      !/^[a-z0-9_-]+$/iu.test(resourceId) || !/^[a-z0-9_-]+$/iu.test(account)) return null
  const path = rule.request.slice("GET ".length).replace("{account}", account).replace("{resource_id}", resourceId)
  return { account, recipient, resourceId, credential: rule.credential, request: apiRequest(source, { method: "GET", path }) }
}

function utcReceiptTime(value: unknown): number {
  if (typeof value !== "string" || value.length > 32) return NaN
  const utc = value.replace(/ \+0000$/u, " GMT")
  const time = Date.parse(utc)
  return Number.isFinite(time) && new Date(time).toUTCString() === utc ? time : NaN
}

/** Read the host's response from that request. No message fields come from the callback. */
export async function readFormMessageLookup(
  source: CatalogChannelSource, response: Response,
  lookup: Pick<PreparedFormMessageLookup, "account" | "recipient" | "resourceId">,
  { account, recipient, nowMs, maxAgeMs }: Recipient & { readonly nowMs: number; readonly maxAgeMs: number },
): Promise<ChannelMessage | null> {
  const rule = ruleFor(source)
  if (rule === undefined || response.status !== 200 || response.redirected ||
      lookup.account !== account || lookup.recipient !== recipient ||
      !matching(account, rule.account_pattern) || !matching(recipient, rule.address_pattern) ||
      !Number.isSafeInteger(nowMs) || !Number.isSafeInteger(maxAgeMs) || maxAgeMs <= 0) {
    await response.body?.cancel().catch(() => undefined)
    return null
  }
  const { response: fields } = rule
  const body = await readJson(response, 32 * 1024)
  const id = bodyValue(body, fields.id)
  const sender = bodyValue(body, fields.sender)
  const time = utcReceiptTime(bodyValue(body, fields.occurred_at))
  const text = nonempty(bodyValue(body, fields.text))
  if (id !== lookup.resourceId || !matching(id, rule.id_pattern) ||
      bodyValue(body, fields.account) !== account || bodyValue(body, fields.recipient) !== recipient ||
      !matching(sender, rule.address_pattern) || text === null ||
      !matchesJsonFields(body, fields.when, false) || !Number.isFinite(time) ||
      time > nowMs || nowMs - time > maxAgeMs) return null
  return { kind: "direct", id, route: recipient, space: sender, sender, text, thread: null }
}
