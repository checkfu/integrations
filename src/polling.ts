import { readJson } from "./json-response.js"
import type { ApiInput } from "./api.js"
import { apiRequest } from "./api.js"
import type { FormField, PollDefinition, SettingField } from "./definition.js"
import { polling } from "./generated/polling.js"
import { settingNames } from "./templates.js"
import type { Values } from "./templates.js"

type PollSource = ApiInput

export interface PollService {
  readonly polls: readonly PollDefinition[]
  readonly settings?: readonly SettingField[]
}

export interface PollSetup {
  readonly id: string
  readonly summary: string
  readonly credential: string
  readonly inputs: readonly FormField[]
  readonly settings: readonly SettingField[]
}

export interface PollOptions {
  readonly inputs?: Values
  readonly settings?: Values
  readonly cursor: string | null
  /** Share this time between planning and reading a tokenless poll with an initial range. */
  readonly nowMs?: number
  readonly maxPageSize?: number
}

export interface PollItem {
  readonly id: string
  readonly occurredAt: string
  readonly payload: unknown
}

export interface PollPage {
  readonly items: readonly PollItem[]
  readonly cursor: string
}

type Window = {
  readonly at: number
  readonly seen: readonly string[]
}

type Cursor = {
  readonly baseline: Window
  readonly latest: Window
  readonly page: number
}

type OpaquePosition = Extract<PollDefinition["cursor"], { kind: "opaque" }>

type OpaqueCursor = {
  readonly activation: number
  readonly token: string | null
  readonly start?: number
}

const OPAQUE_TOKEN_LIMIT = 2048

function serviceOf(source: PollSource): PollService | undefined {
  if (typeof source === "string") {
    return Object.hasOwn(polling, source) ? polling[source as keyof typeof polling] : undefined
  }
  const { api, poll: polls } = source.reference.surfaces
  if (polls === undefined) return undefined
  const names = settingNames(api?.base_url ?? "")
  return { polls, settings: source.reference.settings?.filter(({ id }) => names.has(id)) ?? [] }
}

export function pollSetups(source: PollSource): readonly PollSetup[] {
  const service = serviceOf(source)
  if (service === undefined) return []
  const settings = service.settings ?? []
  return service.polls.map(({ id, summary, credential, inputs = [] }) => ({
    id, summary, credential, inputs, settings,
  }))
}

function definition(source: PollSource, id: string): PollDefinition {
  const poll = serviceOf(source)?.polls.find(entry => entry.id === id)
  if (poll === undefined) throw new Error("Unknown catalog poll.")
  return poll
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

function isWindow(value: unknown): value is Window {
  return isRecord(value) && typeof value.at === "number" && Number.isSafeInteger(value.at) && value.at >= 0 &&
    Array.isArray(value.seen) && value.seen.every(id => typeof id === "string" && id.length > 0 && id.length <= 256)
}

function validTime(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 &&
    Number.isFinite(new Date(value).getTime())
}

function decode(cursor: string | null, nowMs: number, precision: number): Cursor {
  if (cursor === null) {
    if (!validTime(nowMs)) throw new Error("Invalid poll time.")
    const initial = { at: Math.floor(nowMs / precision) * precision, seen: [] }
    return { baseline: initial, latest: initial, page: 1 }
  }
  let value: unknown
  try {
    if (cursor.length > 131_072) throw new Error()
    value = JSON.parse(cursor)
  } catch {
    throw new Error("Invalid poll cursor.")
  }
  if (!isRecord(value) || !isWindow(value.baseline) || !isWindow(value.latest) ||
    value.latest.at < value.baseline.at || typeof value.page !== "number" ||
    !Number.isSafeInteger(value.page) || value.page < 1) throw new Error("Invalid poll cursor.")
  return { baseline: value.baseline, latest: value.latest, page: value.page }
}

function validOpaqueToken(value: unknown): value is string {
  return typeof value === "string" && value.length <= OPAQUE_TOKEN_LIMIT && /^[!-~]+$/u.test(value)
}

function decodeOpaque(position: OpaquePosition, cursor: string | null, nowMs: number): OpaqueCursor {
  if (cursor === null) {
    if (!validTime(nowMs)) throw new Error("Invalid poll time.")
    return { activation: nowMs, token: null }
  }
  let value: unknown
  try {
    if (cursor.length > OPAQUE_TOKEN_LIMIT * 2 + 64) throw new Error()
    value = JSON.parse(cursor)
  } catch {
    throw new Error("Invalid poll cursor.")
  }
  if (!isRecord(value) || !validTime(value.activation) || (value.token !== null && !validOpaqueToken(value.token))) {
    throw new Error("Invalid poll cursor.")
  }
  const { activation, token, start } = value
  if (start === undefined) return { activation, token }
  if (position.initial_range === undefined || token !== null || !validTime(start) || start < activation) {
    throw new Error("Invalid poll cursor.")
  }
  return { activation, token, start }
}

function initialRangeEnd(position: OpaquePosition, cursor: OpaqueCursor, nowMs: number | undefined): number | undefined {
  const range = position.initial_range
  if (range === undefined || cursor.token !== null) return undefined
  const start = cursor.start ?? cursor.activation
  if (!validTime(nowMs)) throw new Error("A bounded poll range requires a valid explicit poll time.")
  if (nowMs - start < range.max_seconds * 1000) return undefined
  return start + (range.max_seconds - range.lag_seconds) * 1000
}

function field(value: unknown, name: string): unknown {
  if (name === "") return value
  if (!isRecord(value)) return undefined
  let current: unknown = value
  for (const part of name.split(".")) {
    if (!isRecord(current) || !Object.hasOwn(current, part)) return undefined
    current = current[part]
  }
  return current
}

function itemOf(value: unknown, poll: PollDefinition) {
  const identity = field(value, poll.item_id)
  const timestamp = field(value, poll.occurred_at.value)
  const id = typeof identity === "string" ? identity
    : typeof identity === "number" && Number.isSafeInteger(identity) ? String(identity) : ""
  const time = typeof timestamp === "string" && poll.occurred_at.unit === "iso" &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/u.test(timestamp)
    ? Date.parse(timestamp)
    : typeof timestamp === "number" && poll.occurred_at.unit !== "iso"
      ? timestamp * (poll.occurred_at.unit === "s" ? 1000 : 1) : NaN
  if (id === "" || id.length > 256 || !validTime(time)) throw new Error("Invalid catalog poll item.")
  return { time, item: { id, occurredAt: new Date(time).toISOString(), payload: value } }
}

function nextPage(headers: Headers, parameter: string, current: number): number | null {
  const links = headers.get("link")
  const next = links?.match(/<([^>]+)>\s*;\s*rel="?next"?(?:\s*(?:;|,)|$)/iu)?.[1]
  if (next === undefined) return null
  const raw = URL.parse(next)?.searchParams.get(parameter)
  const page = Number(raw)
  if (typeof raw !== "string" || !/^\d{1,8}$/u.test(raw) || page !== current + 1) {
    throw new Error("Invalid catalog poll page.")
  }
  return page
}

function pageSize(poll: PollDefinition, limit: number | undefined) {
  if (limit === undefined) return undefined
  const parameter = poll.page_size_parameter
  const defaultSize = parameter === undefined ? undefined : poll.query?.[parameter]
  const position = poll.cursor
  const pageParameter = position.kind === "opaque" ? position.initial_parameter : position.page_parameter
  const endParameter = position.kind === "opaque" ? position.initial_range?.end_parameter : undefined
  if (parameter === undefined || typeof defaultSize !== "number" || !Number.isSafeInteger(defaultSize) ||
    defaultSize < 1 || defaultSize > 100 || parameter === position.parameter || parameter === pageParameter || parameter === endParameter ||
    !Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new Error("Invalid catalog poll page size.")
  return { parameter, value: Math.min(defaultSize, limit) }
}

function positionQuery(poll: PollDefinition, options: PollOptions): Readonly<Record<string, string | number>> {
  const position = poll.cursor
  const nowMs = options.nowMs ?? Date.now()
  if (position.kind === "opaque") {
    const { initial_parameter: initial, parameter, initial_delay_seconds: delay = 0, initial_range: range } = position
    const reserved = range === undefined ? [initial, parameter] : [initial, parameter, range.end_parameter]
    if (new Set(reserved).size !== reserved.length || reserved.some(name => Object.hasOwn(poll.query ?? {}, name))) {
      throw new Error("Invalid catalog poll cursor query.")
    }
    const cursor = decodeOpaque(position, options.cursor, nowMs)
    if (cursor.token !== null) return { [parameter]: cursor.token }
    const initialTime = cursor.start ?? cursor.activation
    const start = position.initial_unit === "iso"
      ? new Date(Math.max(0, initialTime - delay * 1000)).toISOString()
      : Math.max(0, Math.floor(initialTime / 1000) - delay)
    const end = initialRangeEnd(position, cursor, options.nowMs)
    return {
      [initial]: start,
      ...(end === undefined || range === undefined ? {} : { [range.end_parameter]: new Date(end).toISOString() }),
    }
  }
  const cursor = decode(options.cursor, nowMs, position.precision_ms)
  const after = new Date(Math.max(0, cursor.baseline.at - position.precision_ms))
  const watermark = position.precision_ms >= 1000 ? after.toISOString().replace(/\.\d{3}Z$/u, "Z") : after.toISOString()
  return {
    [position.parameter]: watermark,
    ...(cursor.page > 1 ? { [position.page_parameter]: cursor.page } : {}),
  }
}

export function pollRequest(source: PollSource, id: string, options: PollOptions): Request {
  const poll = definition(source, id)
  const size = pageSize(poll, options.maxPageSize)
  const query = positionQuery(poll, options)
  const [method, path] = poll.request.split(" ")
  if (method !== "GET" || path === undefined) throw new Error("Invalid catalog poll request.")
  const target = path.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/gu, (_, name: string) => {
    const rule = poll.inputs?.find(input => input.id === name)
    const value = options.inputs?.[name]
    if (rule === undefined || typeof value !== "string" || value === "" ||
      (rule.pattern !== undefined && !new RegExp(rule.pattern, "u").test(value))) throw new Error(`Invalid poll input: ${name}`)
    return encodeURIComponent(value)
  })
  return apiRequest(source, {
    method, path: target,
    query: {
      ...poll.query,
      ...(size === undefined ? {} : { [size.parameter]: size.value }),
      ...query,
    },
  }, options.settings)
}

function readOpaquePage(poll: PollDefinition, position: OpaquePosition, payload: unknown, page: readonly unknown[],
  options: PollOptions): PollPage {
  const current = decodeOpaque(position, options.cursor, options.nowMs ?? Date.now())
  const { activation, token } = current
  const initialEnd = initialRangeEnd(position, current, options.nowMs)
  const end = position.end_field === undefined ? true : field(payload, position.end_field)
  if (typeof end !== "boolean") throw new Error("Invalid catalog poll page.")
  const reported = field(payload, position.token_field)
  if (reported != null && !validOpaqueToken(reported)) throw new Error("Invalid catalog poll cursor.")

  const items: PollItem[] = []
  let lastId: string | null = null
  for (const value of page) {
    const { time, item } = itemOf(value, poll)
    if (position.token_from_item_id === true) {
      const id = field(value, poll.item_id)
      if (!validOpaqueToken(id) || (lastId !== null && id <= lastId) ||
        (token !== null && (id < token || (id === token && time > activation)))) {
        throw new Error("Invalid catalog poll cursor item ID.")
      }
      lastId = id
    }
    if (time > activation && !items.some(row => row.id === item.id && row.occurredAt === item.occurredAt)) items.push(item)
  }
  if (lastId !== null && reported != null && lastId !== reported) {
    throw new Error("Catalog poll cursor does not match the last item ID.")
  }
  const next = position.token_from_item_id === true ? lastId : reported
  if ((next == null || next === token) && (!end || items.length > 0)) {
    throw new Error("Catalog poll cursor did not advance.")
  }
  if (options.cursor === null && items.length > 0) {
    return { items: [], cursor: JSON.stringify({ activation, token }) }
  }
  const checkpoint = next ?? token
  const rangeEnd = checkpoint === null && end && page.length === 0 && reported == null ? initialEnd : undefined
  // Overlap exclusive bounds so the event at the old window's end remains readable.
  const start = rangeEnd === undefined ? current.start : rangeEnd - 1
  return {
    items,
    cursor: JSON.stringify({
      activation, token: checkpoint,
      ...(checkpoint === null && start !== undefined ? { start } : {}),
    }),
  }
}

export function readPollPage(source: PollSource, id: string, payload: unknown, headers: Headers, options: PollOptions): PollPage {
  const poll = definition(source, id)
  const page = field(payload, poll.items)
  if (!Array.isArray(page) || page.length > (pageSize(poll, options.maxPageSize)?.value ?? 100)) {
    throw new Error("Invalid catalog poll page.")
  }
  if (poll.cursor.kind === "opaque") return readOpaquePage(poll, poll.cursor, payload, page, options)

  const current = decode(options.cursor, options.nowMs ?? Date.now(), poll.cursor.precision_ms)
  const items: PollItem[] = []
  let latestAt = current.latest.at
  let seen = new Set(current.latest.seen)
  let previousTime = 0
  for (const value of page) {
    const { time, item } = itemOf(value, poll)
    if (time < previousTime) throw new Error("Catalog poll items arrived out of order.")
    previousTime = time
    const seenAt = time === latestAt && seen.has(item.id)
    if (options.cursor !== null && time >= current.latest.at && !seenAt &&
      !items.some(row => row.id === item.id && row.occurredAt === item.occurredAt)) items.push(item)
    if (options.cursor === null && time !== latestAt) continue
    if (time > latestAt) {
      latestAt = time
      seen = new Set()
    }
    if (time === latestAt) seen.add(item.id)
  }
  const latest = { at: latestAt, seen: [...seen].sort() }
  const next = options.cursor === null ? null : nextPage(headers, poll.cursor.page_parameter, current.page)
  const cursor = JSON.stringify({ baseline: next === null ? latest : current.baseline, latest, page: next ?? 1 })
  if (cursor.length > 131_072) throw new Error("Catalog poll cursor is too large.")
  return { items, cursor }
}

export async function readPoll(source: PollSource, id: string, response: Response, options: PollOptions): Promise<PollPage> {
  if (!response.ok || response.redirected) {
    await response.body?.cancel().catch(() => undefined)
    throw new Error("Invalid catalog poll response.")
  }
  const payload = await readJson(response, 512 * 1024)
  return readPollPage(source, id, payload, response.headers, options)
}
