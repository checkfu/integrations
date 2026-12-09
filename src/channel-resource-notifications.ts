import { matchesJsonFields, renderChannelFields } from "./channel-admission.js"
import type { CatalogChannelSource } from "./channel-messages.js"
import type { ChannelResourceNotification } from "./definition.js"
import { channel_resource_notifications } from "./generated/channel-resource-notifications.js"
import { readJson } from "./json-response.js"
import { verifyToken } from "./webhook-token.js"
import { bodyValue, nonempty, renderValue } from "./webhook-values.js"

export type { ChannelResourceNotification } from "./definition.js"

type Values = Readonly<Record<string, string>>
interface NotificationBinding {
  readonly inputs: Values
  readonly subscription: string
  readonly tenant: string
  readonly secret: string
}

/** The ID is a lookup locator until the host reads the exact request through its credential. */
interface ResourceRequest {
  readonly id: string
  readonly credential: string
  readonly request: Request
}

const definitions: Readonly<Record<string, ChannelResourceNotification | undefined>> = channel_resource_notifications

function ruleFor(source: CatalogChannelSource) {
  return typeof source === "string" ? Object.hasOwn(definitions, source) ? definitions[source] : undefined
    : source.reference.surfaces.channel?.resource_notification
}

function coordinate(value: unknown, pattern?: string): value is string {
  return typeof value === "string" && value.length <= 256 &&
    /^[a-z0-9][a-z0-9:@._-]*$/iu.test(value) &&
    (pattern === undefined || new RegExp(pattern, "u").exec(value)?.[0] === value)
}

function scopeFor(rule: ChannelResourceNotification, inputs: Values): Values | null {
  const entries = Object.entries(rule.inputs)
  if (entries.length !== Object.keys(inputs).length ||
      entries.some(([key, pattern]) => !Object.hasOwn(inputs, key) || !coordinate(inputs[key], pattern))) return null
  return inputs
}

function render(template: string, values: Values, encode?: typeof encodeURIComponent) {
  return renderValue(template, key => {
    const value = Object.hasOwn(values, key) ? values[key] : undefined
    return value === undefined ? null : encode === undefined ? value : encode(value)
  })
}

function fixedUrl(base: string, path: string | null) {
  const origin = URL.parse(base)
  if (origin === null || origin.protocol !== "https:" || origin.href !== origin.origin + "/" ||
      path === null || !path.startsWith("/") || path.startsWith("//")) return null
  const request = URL.parse(path, origin)
  return request === null || request.origin !== origin.origin || request.search !== "" || request.hash !== ""
    ? null : request.href
}

function requestUrl(rule: ChannelResourceNotification, scope: Values, id: string) {
  return fixedUrl(rule.base_url, render(rule.request, { ...scope, id }, encodeURIComponent))
}

function matchesRequest(rule: ChannelResourceNotification, lookup: ResourceRequest, scope: Values) {
  return coordinate(lookup.id, rule.id_pattern) && lookup.credential === rule.credential &&
    lookup.request.method === "GET" && lookup.request.url === requestUrl(rule, scope, lookup.id)
}

/** Authenticate each notification item separately and emit only credential-free, fixed-origin GETs. */
export async function channelResourceRequests(
  source: CatalogChannelSource, raw: Uint8Array, binding: NotificationBinding,
): Promise<readonly ResourceRequest[] | null> {
  const rule = ruleFor(source)
  if (rule === undefined || raw.byteLength > 32 * 1024 || !coordinate(binding.subscription) ||
      !coordinate(binding.tenant)) return null
  const scope = scopeFor(rule, binding.inputs)
  if (scope === null) return null
  const { notification } = rule
  let payload: unknown
  try {
    payload = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw))
  } catch {
    return null
  }
  const items = bodyValue(payload, notification.items)
  if (!Array.isArray(items) || items.length > 32) return null
  const reads: ResourceRequest[] = []
  const seen = new Set<string>()
  for (const item of items) {
    const id = bodyValue(item, notification.id)
    if (!coordinate(id, rule.id_pattern) || seen.has(id) ||
        bodyValue(item, notification.subscription) !== binding.subscription ||
        bodyValue(item, notification.tenant) !== binding.tenant ||
        !matchesJsonFields(item, notification.when, false) ||
        bodyValue(item, notification.resource) !== render(rule.resource_template, { ...scope, id })) continue
    const proof = await verifyToken(bodyValue(item, notification.token), binding.secret, notification.token_max_length)
    if (typeof proof === "string") continue
    const url = requestUrl(rule, scope, id)
    if (url === null) continue
    seen.add(id)
    reads.push({ id, credential: rule.credential, request: new Request(url, { redirect: "manual" }) })
  }
  return reads
}

/** The host supplies the response from the exact governed read. Callback data never supplies content. */
export async function readChannelResourceMessage(
  source: CatalogChannelSource, response: Response, lookup: ResourceRequest, inputs: Values,
  { nowMs, maxAgeMs, ignoreSender }: { readonly nowMs: number; readonly maxAgeMs: number; readonly ignoreSender?: string },
) {
  const rule = ruleFor(source)
  const scope = rule === undefined ? null : scopeFor(rule, inputs)
  if (rule === undefined || scope === null || response.status !== 200 || response.redirected ||
      !matchesRequest(rule, lookup, scope) ||
      !Number.isSafeInteger(nowMs) || !Number.isSafeInteger(maxAgeMs) || maxAgeMs <= 0) {
    await response.body?.cancel().catch(() => undefined)
    return null
  }
  const body = await readJson(response, 32 * 1024)
  const fields = rule.response
  const sender = bodyValue(body, fields.sender)
  const content = nonempty(bodyValue(body, fields.text))
  const format = bodyValue(body, fields.content_format)
  const time = bodyValue(body, fields.occurred_at)
  const occurredAt = typeof time === "string" &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:[.]\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/u.test(time) ? Date.parse(time) : NaN
  if (!Object.entries(fields.inputs).every(([key, path]) => bodyValue(body, path) === scope[key]) ||
      !matchesJsonFields(body, fields.when, false) || bodyValue(body, fields.id) !== lookup.id ||
      !coordinate(sender) || sender === ignoreSender || content === null || (format !== "text" && format !== "html") ||
      !Number.isFinite(occurredAt) || occurredAt > nowMs || nowMs - occurredAt > maxAgeMs) return null
  return { id: lookup.id, sender, content, format, occurredAt }
}

/** Prepare the identity read used to pin the delegated reply author. */
export function channelResourceIdentityRequest(source: CatalogChannelSource) {
  const rule = ruleFor(source)
  if (rule?.reply === undefined) return null
  const url = fixedUrl(rule.base_url, rule.reply.identity.request)
  return url === null ? null : { credential: rule.credential, request: new Request(url, { redirect: "manual" }) }
}

export async function readChannelResourceIdentity(source: CatalogChannelSource, response: Response) {
  const identity = ruleFor(source)?.reply?.identity
  if (identity === undefined || response.status !== 200 || response.redirected) {
    await response.body?.cancel().catch(() => undefined)
    return null
  }
  const id = bodyValue(await readJson(response, 16 * 1024), identity.id)
  return coordinate(id) ? id : null
}

/** Prepare a plain-text reply to the root that the host read and admitted. */
export function channelResourceReplyRequest(source: CatalogChannelSource, lookup: ResourceRequest, inputs: Values, text: string) {
  const rule = ruleFor(source)
  const scope = rule === undefined ? null : scopeFor(rule, inputs)
  if (rule?.reply === undefined || scope === null || !matchesRequest(rule, lookup, scope) ||
      text === "" || text.length > 16_384 || !/^\/[a-z][a-z0-9_-]*$/iu.test(rule.reply.suffix)) return null
  const body = renderChannelFields(rule.reply.body, key => key === "text" ? text : null)
  return { credential: rule.credential, request: new Request(lookup.request.url + rule.reply.suffix, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), redirect: "manual",
  }) }
}

/** Confirm the reply belongs to the root and the pinned delegated identity. */
export async function readChannelResourceReply(
  source: CatalogChannelSource, response: Response,
  { parent, sender, tenant }: { readonly parent: string; readonly sender: string; readonly tenant: string },
) {
  const reply = ruleFor(source)?.reply
  if (reply === undefined || (response.status !== 200 && response.status !== 201) || response.redirected) {
    await response.body?.cancel().catch(() => undefined)
    return null
  }
  const body = await readJson(response, 32 * 1024)
  const id = bodyValue(body, reply.id)
  return coordinate(id) && id !== parent && bodyValue(body, reply.parent) === parent &&
    bodyValue(body, reply.sender) === sender && bodyValue(body, reply.tenant) === tenant ? id : null
}
