import { apiRequest } from "./api.js"
import { channelFiles } from "./channel-files.js"
import type { ChannelFile } from "./channel-files.js"
import type { ChannelDefinition } from "./channels.js"
import type { JsonObject, ServiceDefinition } from "./definition.js"
import { channels } from "./generated/channels.js"
import { readJson } from "./json-response.js"
import { bodyValue, isRecord, nonempty, readValue, renderValue } from "./webhook-values.js"
import { verifyWebhook } from "./webhooks.js"
import type { SignedWebhookOptions, WebhookRequest, WebhookSecrets } from "./webhooks.js"

export type { ChannelFile } from "./channel-files.js"

export interface ChannelAddress {
  readonly space: string
  readonly thread: string | null
}

export interface ChannelMessage extends ChannelAddress {
  readonly id: string
  readonly kind: "direct" | "shared"
  readonly sender: string
  readonly text: string
  readonly files?: readonly ChannelFile[]
}

export interface ChannelDelivery {
  readonly proof: "signature" | "shared_token"
  readonly account?: string
  readonly messages: readonly ChannelMessage[]
}

export type CatalogChannelSource = string | ServiceDefinition

function definition(source: CatalogChannelSource) {
  if (typeof source !== "string") {
    const channel = source.surfaces?.channel
    const rules = source.reference.surfaces.channel
    if (channel?.protocol !== "catalog" || rules === undefined ||
        !Number.isSafeInteger(channel.maxReplyCharacters) || channel.maxReplyCharacters < 1) return null
    return { rules, maxReplyCharacters: channel.maxReplyCharacters }
  }
  const entry: ChannelDefinition | undefined = Object.hasOwn(channels, source) ? channels[source as keyof typeof channels] : undefined
  return entry?.channel.protocol === "catalog" && entry.surface !== undefined
    ? { rules: entry.surface, maxReplyCharacters: entry.channel.maxReplyCharacters } : null
}

function textValue(value: unknown): string | null {
  return typeof value === "number" && Number.isSafeInteger(value) ? String(value) : nonempty(value)
}

function conditionsMatch(conditions: JsonObject | undefined, render: (template: string) => string | null) {
  return conditions === undefined || Object.entries(conditions).every(([key, value]) =>
    ["string", "number", "boolean"].includes(typeof value) && render(key) === String(value))
}

/** Authenticate the delivery before interpreting the configured message. */
export async function receiveChannel(
  source: CatalogChannelSource, request: WebhookRequest, secrets: WebhookSecrets, options: SignedWebhookOptions = {},
): Promise<ChannelDelivery | null> {
  const channel = definition(source)
  if (channel === null) return null
  const verified = await verifyWebhook(source, request, secrets, options)
  if (!verified.ok || verified.proof === "jwt") return null
  const event = verified.proof === "signature" ? verified.event : verified.claimed.event
  const render = (template: string) => renderValue(template, name =>
    name.startsWith("body.") ? textValue(bodyValue(verified.payload, name.slice(5))) : null)
  const account = channel.rules.route !== undefined && verified.proof === "signature" ? render(channel.rules.route) : null
  const delivery = { proof: verified.proof, ...(account === null ? {} : { account }) }
  if (channel.rules.route !== undefined && account === null) return { ...delivery, messages: [] }
  const rule = channel.rules.messages.find(rule => rule.event === event && conditionsMatch(rule.when, render) &&
    !rule.skip_if?.some(template => render(template) !== null))
  if (rule === undefined) return { ...delivery, messages: [] }
  const space = render(rule.space)
  const sender = render(rule.sender)
  const id = render(rule.id)
  const text = render(rule.text)
  const thread = rule.thread?.map(render).find(part => part !== null) ?? null
  if (space === null || sender === null || id === null) return { ...delivery, messages: [] }
  const files = verified.proof === "signature" && rule.files !== undefined ? channelFiles(rule.files, verified.payload) : []
  if (text === null && files.length === 0) return { ...delivery, messages: [] }
  const messages = [{ kind: rule.kind, space, thread, id, sender, text: text ?? "",
    ...(files.length === 0 ? {} : { files }) }]
  return { ...delivery, messages }
}

/** Accept a direct file response. The host decides how many bytes to consume. */
export async function readChannelFile(response: Response): Promise<ReadableStream<Uint8Array> | null> {
  if (response.status === 200 && !response.redirected) return response.body
  await response.body?.cancel().catch(() => undefined)
  return null
}

/** Prepare a reply and report the credential that the host must attach when sending it. */
export function channelReplyRequest(source: CatalogChannelSource, address: ChannelAddress, text: string) {
  const channel = definition(source)
  if (channel === null) throw new Error("Unknown catalog channel.")
  if (address.space === "" || address.space.length > 256 || (address.thread?.length ?? 0) > 256 ||
    text === "" || text.length > channel.maxReplyCharacters * 2 ||
    [...text].length > channel.maxReplyCharacters) throw new Error("Invalid channel reply.")
  const { reply } = channel.rules
  const [method, path] = reply.request.split(" ")
  if (method === undefined || path === undefined) throw new Error("Invalid channel reply definition.")
  const values: Readonly<Record<string, string | null>> = {
    "address.space": address.space, "address.thread": address.thread, text,
  }
  const body = Object.fromEntries(Object.entries(reply.body).flatMap(([key, template]) => {
    const value = typeof template === "string"
      ? renderValue(template, name => Object.hasOwn(values, name) ? values[name] ?? null : null)
      : template
    return value === null ? [] : [[key, value]]
  }))
  return { credential: reply.credential, request: apiRequest(source, { method, path, body }) }
}

export async function readChannelReply(source: CatalogChannelSource, response: Response) {
  const channel = definition(source)
  if (channel === null) throw new Error("Unknown catalog channel.")
  if (!response.ok || response.redirected) {
    await response.body?.cancel().catch(() => undefined)
    return { ok: false, id: null }
  }
  const payload = await readJson(response, 128 * 1024)
  const { reply } = channel.rules
  if (!isRecord(payload) || Object.entries(reply.expect ?? {}).some(([field, value]) => bodyValue(payload, field) !== value)) {
    return { ok: false, id: null }
  }
  const id = reply.id === undefined ? null :
    renderValue(reply.id, name => textValue(readValue(name, response.headers, payload)))
  return { ok: reply.id === undefined || id !== null, id }
}
