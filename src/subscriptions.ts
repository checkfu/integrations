import type { FormField, JsonObject, JsonValue, ServiceDefinition, SettingField, WebhookSubscription } from "./definition.js"
import { subscriptions as subscriptionDefinitions } from "./generated/subscriptions.js"
import { integrationUrl } from "./templates.js"
import type { Values } from "./templates.js"

export interface SubscriptionDefinition {
  readonly base: string
  readonly settings?: readonly SettingField[]
  readonly types?: readonly { readonly type: string; readonly subscribe_as?: string }[]
  readonly subscribe: WebhookSubscription
}

export interface SubscriptionInput {
  readonly url: string
  readonly inputs?: Values
  readonly settings?: Values
  readonly events: readonly string[]
  readonly secret?: string
  readonly nowMs?: number
}

export interface SubscriptionReceipt {
  readonly id: string | null
  readonly secret: string | null
  readonly expiresAt: string | null
}

export interface SubscriptionBinding {
  readonly id: string | null
  readonly inputs?: Values
  readonly settings?: Values
  readonly nowMs?: number
}

export interface PreparedSubscription {
  readonly request: Request
  readonly credential: string
  readonly secret: "returned" | "supplied" | "held"
}

type SubscriptionSource = string | ServiceDefinition
type TemplateValues = Readonly<Record<string, JsonValue>>
const placeholder = /\{([A-Za-z][A-Za-z0-9_]*)\}/gu
const maxResponse = 64 * 1024

function get(source: SubscriptionSource): SubscriptionDefinition {
  if (typeof source === "string") {
    if (!Object.hasOwn(subscriptionDefinitions, source)) throw new Error("Unknown webhook subscription source.")
    return subscriptionDefinitions[source as keyof typeof subscriptionDefinitions]
  }
  const { surfaces, settings } = source.reference
  const { subscribe, types } = surfaces.events ?? {}
  if (subscribe === undefined || surfaces.api?.base_url === undefined) throw new Error("Unknown webhook subscription source.")
  return {
    base: surfaces.api.base_url, subscribe,
    ...(settings === undefined ? {} : { settings }),
    ...(types === undefined ? {} : { types }),
  }
}

function callback(raw: string): string {
  const url = URL.parse(raw)
  if (url === null || url.protocol !== "https:" || url.username !== "" || url.password !== "" || raw.includes("#")) {
    throw new Error("Webhook callback must be an HTTPS URL without embedded credentials.")
  }
  return url.href
}

function valuesOf(fields: readonly FormField[] | undefined, args: Values | undefined): TemplateValues {
  return Object.fromEntries((fields ?? []).map(({ id, pattern }) => {
    const value = args?.[id]
    if (typeof value !== "string" || value.trim() === "" || value !== value.trim() ||
      (pattern !== undefined && !new RegExp(pattern, "u").test(value))) throw new Error(`Invalid subscription input: ${id}`)
    return [id, value]
  }))
}

function bodyFrom(value: JsonValue, values: TemplateValues): JsonValue {
  if (typeof value === "string") {
    const exact = /^\{([A-Za-z][A-Za-z0-9_]*)\}$/u.exec(value)?.[1]
    if (exact !== undefined && Object.hasOwn(values, exact)) return values[exact]!
    return value.replace(placeholder, (_, name: string) => {
      const part = Object.hasOwn(values, name) ? values[name] : undefined
      if (typeof part !== "string") throw new Error(`Invalid subscription input: ${name}`)
      return part
    })
  }
  if (Array.isArray(value)) return value.map(field => bodyFrom(field, values))
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, field]) => [key, bodyFrom(field, values)]))
  }
  return value
}

function requestOf(
  definition: SubscriptionDefinition,
  template: string,
  values: TemplateValues,
  settings: Values | undefined,
  body: JsonObject | undefined,
): Request {
  const rule = /^(POST|PUT|PATCH|DELETE) (\/[^\s\\]*)$/u.exec(template)
  if (rule === null) throw new Error("Invalid subscription request.")
  const [, method, templatePath] = rule
  if (templatePath === undefined || templatePath.startsWith("//") || templatePath.includes("#")) {
    throw new Error("Invalid subscription request path.")
  }
  const path = templatePath.replace(placeholder, (_, name: string) => {
    const value = Object.hasOwn(values, name) ? values[name] : undefined
    if (typeof value !== "string" || value === "" || value.trim() !== value || value === "." || value === ".." ||
      /[\u0000-\u0020\\/%?#]/u.test(value)) throw new Error(`Invalid subscription input: ${name}`)
    return encodeURIComponent(value)
  })
  if (/[{}]/u.test(path) || /(?:^|\/)\.{1,2}(?:\/|\?|$)/u.test(path)) throw new Error("Invalid subscription request path.")
  const base = integrationUrl(definition.base, definition.settings, settings)
  const url = new URL(base.href.replace(/\/$/u, "") + path)
  return new Request(url, {
    ...(method === undefined ? {} : { method }), redirect: "manual",
    headers: body === undefined ? { accept: "application/json" }
      : { accept: "application/json", "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(bodyFrom(body, values)) }),
  })
}

function expiration(lastSeconds: number | undefined, nowMs: number | undefined): string | null {
  if (lastSeconds === undefined) return null
  const instant = new Date((nowMs ?? Date.now()) + lastSeconds * 1000)
  return Number.isFinite(instant.getTime()) ? instant.toISOString() : null
}

export function subscribeRequest(source: SubscriptionSource, options: SubscriptionInput): PreparedSubscription {
  const definition = get(source)
  const { subscribe, types } = definition
  if (subscribe.request === undefined) throw new Error("This source requires manual subscription setup.")
  const events = [...new Set(options.events)].map(event => {
    const found = types?.find(option => option.type === event)
    if (event === "" || (types !== undefined && found === undefined)) throw new Error("Unknown subscription event.")
    return found?.subscribe_as ?? event
  })
  if (subscribe.types_as === "flags") throw new Error("This source requires manual subscription setup.")
  const secret = subscribe.secret.from_response !== undefined ? "returned"
    : subscribe.secret.generate ? "supplied" : "held"
  if (secret === "supplied" && !options.secret) throw new Error("Supply a webhook signing secret.")
  const until = expiration(subscribe.lasts_seconds, options.nowMs)
  const values = {
    ...valuesOf(subscribe.inputs, options.inputs),
    events_url: callback(options.url), types: subscribe.types_as === "comma" ? events.join(",") : events,
    ...(options.secret === undefined ? {} : { secret: options.secret }),
    ...(until === null ? {} : { expires_at: until }),
  }
  return {
    request: requestOf(definition, subscribe.request, values, options.settings, subscribe.body),
    credential: subscribe.credential,
    secret,
  }
}

async function responseBody(response: Response): Promise<unknown> {
  if (!response.ok || response.redirected || response.body === null) throw new Error("Invalid subscription response.")
  const reader = response.body.getReader()
  const text = new TextDecoder("utf-8", { fatal: true })
  let length = 0
  let json = ""
  try {
    for (;;) {
      const part = await reader.read()
      if (part.done) break
      length += part.value.byteLength
      if (length > maxResponse) {
        await reader.cancel()
        throw new Error("Invalid subscription response.")
      }
      json += text.decode(part.value, { stream: true })
    }
    return JSON.parse(json + text.decode())
  } catch {
    throw new Error("Invalid subscription response.")
  } finally {
    reader.releaseLock()
  }
}

function responseValue(payload: unknown, template: string | undefined): unknown {
  const path = template === undefined ? undefined : /^\{([A-Za-z0-9_.-]+)\}$/u.exec(template)?.[1]
  if (path === undefined) return null
  let value = payload
  for (const field of path.split(".")) {
    if (typeof value !== "object" || value === null || !Object.hasOwn(value, field)) return null
    value = (value as Record<string, unknown>)[field]
  }
  return value
}

const responseText = (value: unknown) => typeof value === "string" && value.length > 0 ? value : null

export async function readSubscription(
  source: SubscriptionSource,
  response: Response,
  { nowMs, phase = "create" }: { readonly nowMs?: number; readonly phase?: "create" | "renew" } = {},
): Promise<SubscriptionReceipt> {
  const { subscribe } = get(source)
  const body = await responseBody(response)
  const creating = phase === "create"
  const identity = creating ? responseValue(body, subscribe.id) : null
  const id = typeof identity === "number" && Number.isSafeInteger(identity) && identity >= 0 ? String(identity) : responseText(identity)
  const secret = creating ? responseText(responseValue(body, subscribe.secret.from_response)) : null
  const expires = responseValue(body, subscribe.expires_at)
  const date = typeof expires === "string" ? Date.parse(expires) : NaN
  if ((creating && subscribe.id !== undefined && id === null) ||
    (creating && subscribe.secret.from_response !== undefined && secret === null) ||
    (expires !== null && !Number.isFinite(date))) throw new Error("Invalid subscription response.")
  return {
    id, secret,
    expiresAt: subscribe.expires_at === undefined ? expiration(subscribe.lasts_seconds, nowMs)
      : Number.isFinite(date) ? new Date(date).toISOString() : null,
  }
}

function followUp(source: SubscriptionSource, binding: SubscriptionBinding, action: "renew" | "unsubscribe"): Request | null {
  const definition = get(source)
  const { subscribe } = definition
  const rule = action === "renew" ? subscribe.renew
    : subscribe.unsubscribe === undefined ? undefined : { request: subscribe.unsubscribe }
  if (rule === undefined) return null
  const until = expiration(subscribe.lasts_seconds, binding.nowMs)
  const values = {
    ...valuesOf(subscribe.inputs, binding.inputs),
    ...(binding.id === null ? {} : { subscription_id: binding.id }),
    ...(until === null ? {} : { expires_at: until }),
  }
  return requestOf(definition, rule.request, values, binding.settings, rule.body)
}

export const renewRequest = (source: SubscriptionSource, binding: SubscriptionBinding): Request | null =>
  followUp(source, binding, "renew")

export const unsubscribeRequest = (source: SubscriptionSource, binding: SubscriptionBinding): Request | null =>
  followUp(source, binding, "unsubscribe")
