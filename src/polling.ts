import { readJson } from "./json-response.js"
import type { ApiInput } from "./api.js"
import { apiRequest } from "./api.js"
import type { PollDefinition } from "./definition.js"
import { polling } from "./generated/polling.js"
import type { Values } from "./templates.js"

type PollSource = ApiInput

export interface PollService {
  readonly polls: readonly PollDefinition[]
}

export interface PollOptions {
  readonly inputs?: Values
  readonly settings?: Values
  readonly cursor: string | null
  readonly nowMs?: number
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

function definition(source: PollSource, id: string): PollDefinition {
  const entries = typeof source === "string"
    ? (Object.hasOwn(polling, source) ? polling[source as keyof typeof polling].polls : undefined)
    : source.reference.surfaces.poll
  const poll = entries?.find(entry => entry.id === id)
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

function decode(cursor: string | null, nowMs: number, precision: number): Cursor {
  if (cursor === null) {
    if (!Number.isSafeInteger(nowMs) || nowMs < 0 || !Number.isFinite(new Date(nowMs).getTime())) {
      throw new Error("Invalid poll time.")
    }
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
  if (id === "" || id.length > 256 || !Number.isSafeInteger(time) || time < 0 ||
    !Number.isFinite(new Date(time).getTime())) throw new Error("Invalid catalog poll item.")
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

export function pollRequest(source: PollSource, id: string, options: PollOptions): Request {
  const poll = definition(source, id)
  const cursor = decode(options.cursor, options.nowMs ?? Date.now(), poll.cursor.precision_ms)
  const [method, path] = poll.request.split(" ")
  if (method !== "GET" || path === undefined) throw new Error("Invalid catalog poll request.")
  const target = path.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/gu, (_, name: string) => {
    const rule = poll.inputs?.find(input => input.id === name)
    const value = options.inputs?.[name]
    if (rule === undefined || typeof value !== "string" || value === "" ||
      (rule.pattern !== undefined && !new RegExp(rule.pattern, "u").test(value))) throw new Error(`Invalid poll input: ${name}`)
    return encodeURIComponent(value)
  })
  const after = new Date(Math.max(0, cursor.baseline.at - poll.cursor.precision_ms))
  const watermark = poll.cursor.precision_ms >= 1000 ? after.toISOString().replace(/\.\d{3}Z$/u, "Z") : after.toISOString()
  return apiRequest(source, {
    method, path: target,
    query: {
      ...poll.query,
      [poll.cursor.parameter]: watermark,
      ...(cursor.page > 1 ? { [poll.cursor.page_parameter]: cursor.page } : {}),
    },
  }, options.settings)
}

export function readPollPage(source: PollSource, id: string, payload: unknown, headers: Headers, options: PollOptions): PollPage {
  const poll = definition(source, id)
  const current = decode(options.cursor, options.nowMs ?? Date.now(), poll.cursor.precision_ms)
  const page = field(payload, poll.items)
  if (!Array.isArray(page) || page.length > 100) throw new Error("Invalid catalog poll page.")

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
