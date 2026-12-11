import { isOwnKey } from "./own-key.js"
import { readJson } from "./json-response.js"
import type { ApiInput } from "./api.js"
import { apiRequest } from "./api.js"
import type { FormField, PollDefinition, SettingField } from "./definition.js"
import { polling } from "./generated/polling.js"
import { settingNames } from "./templates.js"
import type { Values } from "./templates.js"

type PollSource = ApiInput

export interface PollService {
	readonly polls: ReadonlyArray<PollDefinition>
	readonly settings?: ReadonlyArray<SettingField>
}

export interface PollSetup {
	readonly id: string
	readonly summary: string
	readonly credential: string
	readonly inputs: ReadonlyArray<FormField>
	readonly settings: ReadonlyArray<SettingField>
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
	readonly items: ReadonlyArray<PollItem>
	readonly cursor: string
	readonly hasMore?: boolean
}

type Window = {
	readonly at: number
	readonly seen: ReadonlyArray<string>
}

type Cursor = {
	readonly baseline: Window
	readonly latest: Window
	readonly page: number | string
}

type OpaquePosition = Extract<PollDefinition["cursor"], { kind: "opaque" }>
type OffsetPosition = Extract<PollDefinition["cursor"], { kind: "window_offset" }>
type SequencePosition = Extract<PollDefinition["cursor"], { kind: "sequence" }>
type WatermarkPosition = Exclude<
	PollDefinition["cursor"],
	OpaquePosition | OffsetPosition | SequencePosition
>
type TokenWatermarkPosition = Extract<WatermarkPosition, { kind: "watermark" }>

type OpaqueCursor = {
	readonly activation: number
	readonly token: string | null
	readonly start?: number
}
type SequenceCursor = {
	readonly activation: number
	readonly next: number
}

type OffsetItem = { readonly time: number; readonly ordinal: number }

type OffsetScan = {
	readonly end: number
	readonly offset: number
	readonly size: number
	readonly last: OffsetItem
}

type OffsetCursor = {
	readonly activation: number
	readonly start: number
	readonly scan?: OffsetScan
}

const OPAQUE_TOKEN_LIMIT = 2048

function serviceOf(source: PollSource): PollService | undefined {
	if (typeof source === "string") {
		return isOwnKey(polling, source) ? polling[source] : undefined
	}
	const { api, poll: polls } = source.reference.surfaces
	if (polls === undefined) {
		return undefined
	}
	const names = settingNames(api?.base_url ?? "")
	return { polls, settings: source.reference.settings?.filter(({ id }) => names.has(id)) ?? [] }
}

export function pollSetups(source: PollSource): ReadonlyArray<PollSetup> {
	const service = serviceOf(source)
	if (service === undefined) {
		return []
	}
	const settings = service.settings ?? []
	return service.polls.map(({ id, summary, credential, inputs = [] }) => ({
		id,
		summary,
		credential,
		inputs,
		settings,
	}))
}

function definition(source: PollSource, id: string): PollDefinition {
	const poll = serviceOf(source)?.polls.find((entry) => entry.id === id)
	if (poll === undefined) {
		throw new Error("Unknown catalog poll.")
	}
	return poll
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
	return value !== null && typeof value === "object" && !Array.isArray(value)
}

function isWindow(value: unknown): value is Window {
	return (
		isRecord(value) &&
		typeof value.at === "number" &&
		Number.isSafeInteger(value.at) &&
		value.at >= 0 &&
		Array.isArray(value.seen) &&
		value.seen.every((id) => typeof id === "string" && id.length > 0 && id.length <= 256)
	)
}

function validTimestamp(value: number): boolean {
	return Number.isSafeInteger(value) && value >= 0 && Number.isFinite(new Date(value).getTime())
}

function validTime(value: unknown): value is number {
	return typeof value === "number" && validTimestamp(value)
}

function decode(cursor: string | null, nowMs: number, position: WatermarkPosition): Cursor {
	if (cursor === null) {
		if (!validTimestamp(nowMs)) {
			throw new Error("Invalid poll time.")
		}
		const precision = position.precision_ms
		const initial = { at: Math.floor(nowMs / precision) * precision, seen: [] }
		return { baseline: initial, latest: initial, page: 1 }
	}
	let value: unknown
	try {
		if (cursor.length > 131_072) {
			throw new Error()
		}
		value = JSON.parse(cursor)
	} catch {
		throw new Error("Invalid poll cursor.")
	}
	if (
		!isRecord(value) ||
		!isWindow(value.baseline) ||
		!isWindow(value.latest) ||
		value.latest.at < value.baseline.at
	) {
		throw new Error("Invalid poll cursor.")
	}
	const { baseline, latest, page } = value
	if (
		typeof page === "number" &&
		Number.isSafeInteger(page) &&
		page >= 1 &&
		(position.kind === "watermark" ? page === 1 : page <= (position.max_pages ?? Infinity))
	) {
		return { baseline, latest, page }
	}
	if (position.kind === "watermark" && validOpaqueToken(page)) {
		return { baseline, latest, page }
	}
	throw new Error("Invalid poll cursor.")
}

function validOpaqueToken(value: unknown): value is string {
	return typeof value === "string" && value.length <= OPAQUE_TOKEN_LIMIT && /^[!-~]+$/u.test(value)
}

function decodeOpaque(
	position: OpaquePosition,
	cursor: string | null,
	nowMs: number,
): OpaqueCursor {
	if (cursor === null) {
		if (!validTimestamp(nowMs)) {
			throw new Error("Invalid poll time.")
		}
		return { activation: nowMs, token: null }
	}
	let value: unknown
	try {
		if (cursor.length > OPAQUE_TOKEN_LIMIT * 2 + 64) {
			throw new Error()
		}
		value = JSON.parse(cursor)
	} catch {
		throw new Error("Invalid poll cursor.")
	}
	if (
		!isRecord(value) ||
		!validTime(value.activation) ||
		(value.token !== null && !validOpaqueToken(value.token))
	) {
		throw new Error("Invalid poll cursor.")
	}
	const { activation, token, start } = value
	if (start === undefined) {
		return { activation, token }
	}
	if (
		position.initial_range === undefined ||
		token !== null ||
		!validTime(start) ||
		start < activation
	) {
		throw new Error("Invalid poll cursor.")
	}
	return { activation, token, start }
}

function initialRangeEnd(
	position: OpaquePosition,
	cursor: OpaqueCursor,
	nowMs: number | undefined,
): number | undefined {
	const range = position.initial_range
	if (range === undefined || cursor.token !== null) {
		return undefined
	}
	const start = cursor.start ?? cursor.activation
	if (nowMs === undefined || !validTimestamp(nowMs)) {
		throw new Error("A bounded poll range requires a valid explicit poll time.")
	}
	if (nowMs - start < range.max_seconds * 1000) {
		return undefined
	}
	return start + (range.max_seconds - range.lag_seconds) * 1000
}

function field(value: unknown, name: string | ReadonlyArray<string>) {
	if (name === "") {
		return value
	}
	if (!isRecord(value)) {
		return undefined
	}
	let current: unknown = value
	for (const part of typeof name === "string" ? name.split(".") : name) {
		if (!isRecord(current) || !Object.hasOwn(current, part)) {
			return undefined
		}
		current = current[part]
	}
	return current
}

function itemOf(value: unknown, poll: PollDefinition) {
	const identity = field(value, poll.item_id)
	const timestamp = field(value, poll.occurred_at.value)
	const id =
		typeof identity === "string"
			? identity
			: typeof identity === "number" && Number.isSafeInteger(identity)
				? String(identity)
				: ""
	const time =
		typeof timestamp === "string" &&
		poll.occurred_at.unit === "iso" &&
		/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/u.test(timestamp)
			? Date.parse(timestamp)
			: typeof timestamp === "number" && poll.occurred_at.unit !== "iso"
				? timestamp * (poll.occurred_at.unit === "s" ? 1000 : 1)
				: Number.NaN
	if (id === "" || id.length > 256 || !validTime(time)) {
		throw new Error("Invalid catalog poll item.")
	}
	return { time, item: { id, occurredAt: new Date(time).toISOString(), payload: value } }
}

function nextPage(headers: Headers, parameter: string, current: number): number | null {
	const links = headers.get("link")
	const next = links?.match(/<([^>]+)>\s*;\s*rel="?next"?(?:\s*(?:;|,)|$)/iu)?.[1]
	if (next === undefined) {
		return null
	}
	const raw = URL.parse(next)?.searchParams.get(parameter)
	const page = Number(raw)
	if (typeof raw !== "string" || !/^\d{1,8}$/u.test(raw) || page !== current + 1) {
		throw new Error("Invalid catalog poll page.")
	}
	return page
}

function streamLink(headers: Headers): string {
	const links = headers.get("link")
	if (links === null || links.length > 16_384) {
		throw new Error("Invalid catalog poll continuation header.")
	}
	const [first, ...duplicates] = links.matchAll(
		/(?:^|,)\s*<([^<>]+)>\s*;\s*rel\s*=\s*(?:"next"|next)(?=\s*(?:;|,|$))/giu,
	)
	if (first?.[1] === undefined || duplicates.length !== 0) {
		throw new Error("Invalid catalog poll continuation header.")
	}
	return first[1]
}

function continuationFromLink(
	value: unknown,
	parameter: string,
	target: string,
): string | undefined {
	const expected = new URL(target)
	const next = typeof value === "string" && value.length <= 8192 ? URL.parse(value, expected) : null
	if (
		next === null ||
		next.origin !== expected.origin ||
		next.pathname.replace(/\/$/u, "") !== expected.pathname.replace(/\/$/u, "") ||
		next.username !== "" ||
		next.password !== "" ||
		next.hash !== ""
	) {
		throw new Error("Invalid catalog poll continuation address.")
	}
	const [token, ...duplicates] = next.searchParams.getAll(parameter)
	if (duplicates.length > 0) {
		throw new Error("Invalid catalog poll continuation token.")
	}
	return token
}

function watermarkPage(
	position: TokenWatermarkPosition,
	payload: unknown,
	target: string,
	current: Cursor["page"],
): string | null {
	const { link_field: link, token_field: fieldName } = position.next
	const value = field(payload, link ?? fieldName)
	if (value === null || value === undefined) {
		return null
	}
	const token =
		link === undefined ? value : continuationFromLink(value, position.page_parameter, target)
	if (!validOpaqueToken(token) || token === current) {
		throw new Error("Invalid catalog poll continuation token.")
	}
	return token
}

function pageSize(poll: PollDefinition, limit: number | undefined) {
	if (limit === undefined) {
		return undefined
	}
	const parameter = poll.page_size_parameter
	const defaultSize = parameter === undefined ? undefined : poll.query?.[parameter]
	const position = poll.cursor
	const pageParameter =
		position.kind === "opaque"
			? position.initial_parameter
			: position.kind === "sequence"
				? undefined
				: position.page_parameter
	const endParameter =
		position.kind === "opaque"
			? position.initial_range?.end_parameter
			: position.kind === "window_offset"
				? position.end_parameter
				: undefined
	if (
		parameter === undefined ||
		typeof defaultSize !== "number" ||
		!Number.isSafeInteger(defaultSize) ||
		defaultSize < 1 ||
		defaultSize > 100 ||
		parameter === position.parameter ||
		parameter === pageParameter ||
		parameter === endParameter ||
		!Number.isSafeInteger(limit) ||
		limit < 1 ||
		limit > 100
	) {
		throw new Error("Invalid catalog poll page size.")
	}
	const value = Math.min(defaultSize, limit)
	if (value < (poll.minimum_page_size ?? 1)) {
		throw new Error("Invalid catalog poll page size.")
	}
	return { parameter, value }
}

function positiveInteger(value: unknown): value is number {
	return typeof value === "number" && Number.isSafeInteger(value) && value > 0
}

function sequenceCursor(
	position: SequencePosition,
	cursor: string | null,
	nowMs: number,
): SequenceCursor {
	if (!positiveInteger(position.initial)) {
		throw new Error("Invalid catalog poll sequence.")
	}
	if (cursor === null) {
		if (!validTimestamp(nowMs)) {
			throw new Error("Invalid poll time.")
		}
		return { activation: nowMs, next: position.initial }
	}
	let state: unknown
	try {
		if (cursor.length > 128) {
			throw new Error()
		}
		state = JSON.parse(cursor)
	} catch {
		throw new Error("Invalid catalog poll sequence cursor.")
	}
	if (
		!isRecord(state) ||
		!validTime(state.activation) ||
		!positiveInteger(state.next) ||
		state.next < position.initial
	) {
		throw new Error("Invalid catalog poll sequence cursor.")
	}
	return { activation: state.activation, next: state.next }
}

function offsetCursor(
	position: OffsetPosition,
	cursor: string | null,
	nowMs: number | undefined,
): OffsetCursor {
	const precision = position.precision_ms
	if (cursor === null) {
		if (nowMs === undefined || !validTimestamp(nowMs)) {
			throw new Error("A bounded poll window requires a valid explicit poll time.")
		}
		return { activation: nowMs, start: Math.floor(nowMs / precision) * precision }
	}
	let value: unknown
	try {
		if (cursor.length > 1024) {
			throw new Error()
		}
		value = JSON.parse(cursor)
	} catch {
		throw new Error("Invalid catalog poll cursor.")
	}
	if (
		!isRecord(value) ||
		!validTime(value.activation) ||
		!validTime(value.start) ||
		value.start % precision !== 0 ||
		value.start < Math.floor(value.activation / precision) * precision
	) {
		throw new Error("Invalid catalog poll cursor.")
	}
	const { activation, start, scan } = value
	if (scan === undefined) {
		return { activation, start }
	}
	if (
		!isRecord(scan) ||
		!validTime(scan.end) ||
		scan.end <= start ||
		scan.end % precision !== 0 ||
		scan.end - start > position.max_seconds * 1000 ||
		!positiveInteger(scan.offset) ||
		!positiveInteger(scan.size) ||
		scan.size > 100 ||
		scan.offset % scan.size !== 0 ||
		scan.offset + scan.size > position.max_records ||
		!isRecord(scan.last) ||
		!validTime(scan.last.time) ||
		!positiveInteger(scan.last.ordinal) ||
		scan.last.time < Math.max(0, start - precision) ||
		scan.last.time > scan.end
	) {
		throw new Error("Invalid catalog poll cursor.")
	}
	return {
		activation,
		start,
		scan: {
			end: scan.end,
			offset: scan.offset,
			size: scan.size,
			last: { time: scan.last.time, ordinal: scan.last.ordinal },
		},
	}
}

function offsetPlan(poll: PollDefinition, position: OffsetPosition, options: PollOptions) {
	const cursor = offsetCursor(position, options.cursor, options.nowMs)
	const size = pageSize(poll, options.maxPageSize ?? 100)
	if (size === undefined || (cursor.scan?.size ?? 0) > size.value) {
		throw new Error("Invalid catalog poll page size.")
	}
	const { nowMs } = options
	if (cursor.scan === undefined && (nowMs === undefined || !validTimestamp(nowMs))) {
		throw new Error("A bounded poll window requires a valid explicit poll time.")
	}
	const precision = position.precision_ms
	const until =
		cursor.scan?.end ??
		Math.min(
			Math.floor((nowMs ?? 0) / precision) * precision,
			cursor.start + position.max_seconds * 1000,
		)
	const idle = options.cursor === null || until <= cursor.start
	return {
		cursor,
		idle,
		since: Math.max(0, cursor.start - precision),
		until: idle ? Math.max(precision, cursor.start) : until,
		offset: cursor.scan?.offset ?? 0,
		size: {
			parameter: size.parameter,
			value: cursor.scan?.size ?? Math.min(size.value, position.max_records),
		},
	}
}

interface PollQuery {
	readonly [parameter: string]: string | number
}

function positionQuery(poll: PollDefinition, options: PollOptions): PollQuery {
	const position = poll.cursor
	if (position.kind === "window_offset") {
		const reserved = [position.parameter, position.end_parameter, position.page_parameter]
		if (
			new Set(reserved).size !== reserved.length ||
			reserved.some((name) => Object.hasOwn(poll.query ?? {}, name))
		) {
			throw new Error("Invalid catalog poll cursor query.")
		}
		const { since, until, offset, size } = offsetPlan(poll, position, options)
		return {
			[position.parameter]: new Date(since).toISOString(),
			[position.end_parameter]: new Date(until).toISOString(),
			[position.page_parameter]: offset,
			[size.parameter]: size.value,
		}
	}
	const nowMs = options.nowMs ?? Date.now()
	if (position.kind === "sequence") {
		if (Object.hasOwn(poll.query ?? {}, position.parameter)) {
			throw new Error("Invalid catalog poll cursor query.")
		}
		return { [position.parameter]: sequenceCursor(position, options.cursor, nowMs).next }
	}
	if (position.kind === "opaque") {
		const {
			initial_parameter: initial,
			parameter,
			initial_delay_seconds: delay = 0,
			initial_range: range,
		} = position
		const reserved =
			range === undefined ? [initial, parameter] : [initial, parameter, range.end_parameter]
		if (
			new Set(reserved).size !== reserved.length ||
			reserved.some((name) => Object.hasOwn(poll.query ?? {}, name))
		) {
			throw new Error("Invalid catalog poll cursor query.")
		}
		const cursor = decodeOpaque(position, options.cursor, nowMs)
		if (cursor.token !== null) {
			return { [parameter]: cursor.token }
		}
		const initialTime = cursor.start ?? cursor.activation
		const start =
			position.initial_unit === "iso"
				? new Date(Math.max(0, initialTime - delay * 1000)).toISOString()
				: Math.max(0, Math.floor(initialTime / 1000) - delay)
		const end = initialRangeEnd(position, cursor, options.nowMs)
		return {
			[initial]: start,
			...(end === undefined || range === undefined
				? {}
				: { [range.end_parameter]: new Date(end).toISOString() }),
		}
	}
	const cursor = decode(options.cursor, nowMs, position)
	const after = Math.max(0, cursor.baseline.at - position.precision_ms)
	const iso = new Date(after).toISOString()
	const isoWatermark = position.precision_ms >= 1000 ? iso.replace(/\.\d{3}Z$/u, "Z") : iso
	if (position.kind === "watermark") {
		const watermark =
			position.unit === "s"
				? Math.floor(after / 1000)
				: position.unit === "ms"
					? after
					: isoWatermark
		return {
			[position.parameter]:
				position.value_template?.replace("{watermark}", String(watermark)) ?? watermark,
			...(typeof cursor.page === "string" ? { [position.page_parameter]: cursor.page } : {}),
		}
	}
	return {
		[position.parameter]: isoWatermark,
		...(typeof cursor.page === "number" && cursor.page > 1
			? { [position.page_parameter]: cursor.page }
			: {}),
	}
}

export function pollRequest(source: PollSource, id: string, options: PollOptions): Request {
	const poll = definition(source, id)
	const size = pageSize(poll, options.maxPageSize)
	const query = positionQuery(poll, options)
	const [method, path] = poll.request.split(" ")
	if (method !== "GET" || path === undefined) {
		throw new Error("Invalid catalog poll request.")
	}
	const target = path.replaceAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/gu, (_, name: string) => {
		const rule = poll.inputs?.find((input) => input.id === name)
		const value = options.inputs?.[name]
		if (
			rule === undefined ||
			typeof value !== "string" ||
			value === "" ||
			(rule.pattern !== undefined && !new RegExp(rule.pattern, "u").test(value))
		) {
			throw new Error(`Invalid poll input: ${name}`)
		}
		return encodeURIComponent(value)
	})
	return apiRequest(
		source,
		{
			method,
			path: target,
			query: {
				...poll.query,
				...(size === undefined ? {} : { [size.parameter]: size.value }),
				...query,
			},
		},
		options.settings,
	)
}

function readOpaquePage(
	source: PollSource,
	poll: PollDefinition,
	position: OpaquePosition,
	payload: unknown,
	page: ReadonlyArray<unknown>,
	headers: Headers,
	options: PollOptions,
): PollPage {
	const current = decodeOpaque(position, options.cursor, options.nowMs ?? Date.now())
	const { activation, token } = current
	const initialEnd = initialRangeEnd(position, current, options.nowMs)
	const end = position.end_field === undefined ? true : field(payload, position.end_field)
	if (typeof end !== "boolean") {
		throw new Error("Invalid catalog poll page.")
	}
	const streaming = position.stream_link_header === "link"
	const link = streaming
		? streamLink(headers)
		: position.token_link_field === undefined
			? undefined
			: field(payload, position.token_link_field)
	const reported =
		link === null || link === undefined
			? position.token_field === undefined
				? undefined
				: field(payload, position.token_field)
			: continuationFromLink(link, position.parameter, pollRequest(source, poll.id, options).url)
	if (link !== null && link !== undefined && reported === undefined) {
		throw new Error("Invalid catalog poll continuation token.")
	}
	if (reported !== null && reported !== undefined && !validOpaqueToken(reported)) {
		throw new Error("Invalid catalog poll cursor.")
	}

	const items: Array<PollItem> = []
	let lastId: string | null = null
	for (const value of page) {
		const { time, item } = itemOf(value, poll)
		if (position.token_from_item_id === true) {
			const id = field(value, poll.item_id)
			if (
				!validOpaqueToken(id) ||
				(lastId !== null && id <= lastId) ||
				(token !== null && (id < token || (id === token && time > activation)))
			) {
				throw new Error("Invalid catalog poll cursor item ID.")
			}
			lastId = id
		}
		if (
			time > activation &&
			!items.some((row) => row.id === item.id && row.occurredAt === item.occurredAt)
		) {
			items.push(item)
		}
	}
	if (lastId !== null && reported !== null && reported !== undefined && lastId !== reported) {
		throw new Error("Catalog poll cursor does not match the last item ID.")
	}
	const next = position.token_from_item_id === true ? lastId : reported
	if (
		(next === null || next === undefined || next === token) &&
		(!end || (streaming ? page.length > 0 : items.length > 0))
	) {
		throw new Error("Catalog poll cursor did not advance.")
	}
	if (options.cursor === null && items.length > 0) {
		return {
			items: [],
			cursor: JSON.stringify({ activation, token }),
			...(streaming ? { hasMore: true } : {}),
		}
	}
	const checkpoint = next ?? token
	const rangeEnd =
		checkpoint === null && end && page.length === 0 && (reported === null || reported === undefined)
			? initialEnd
			: undefined
	// Overlap exclusive bounds so the event at the old window's end remains readable.
	const start = rangeEnd === undefined ? current.start : rangeEnd - 1
	return {
		items,
		...(streaming ? { hasMore: page.length > 0 } : {}),
		cursor: JSON.stringify({
			activation,
			token: checkpoint,
			...(checkpoint === null && start !== undefined ? { start } : {}),
		}),
	}
}

function readSequencePage(
	poll: PollDefinition,
	position: SequencePosition,
	payload: unknown,
	page: ReadonlyArray<unknown>,
	options: PollOptions,
): PollPage {
	const current = sequenceCursor(position, options.cursor, options.nowMs ?? Date.now())
	const next = field(payload, position.next_field)
	const hasMore = field(payload, position.more_field)
	if (!positiveInteger(next) || typeof hasMore !== "boolean" || (page.length === 0 && hasMore)) {
		throw new Error("Invalid catalog poll sequence page.")
	}
	// The response points one past the last row. Each row's position is its delivery identity.
	const first = next - page.length
	if (
		first < current.next ||
		(first !== current.next && (options.cursor !== null || page.length === 0))
	) {
		throw new Error("Invalid catalog poll sequence range.")
	}
	const items: Array<PollItem> = []
	for (const [index, value] of page.entries()) {
		const { time, item } = itemOf(value, poll)
		if (time > current.activation) {
			items.push({ ...item, id: String(first + index) })
		}
	}
	if (options.cursor === null && items.length > 0) {
		// Replay the first page if it already contains changes after activation.
		return {
			items: [],
			cursor: JSON.stringify({ activation: current.activation, next: first }),
			hasMore: true,
		}
	}
	return { items, cursor: JSON.stringify({ activation: current.activation, next }), hasMore }
}

function readOffsetPage(
	poll: PollDefinition,
	position: OffsetPosition,
	payload: unknown,
	page: ReadonlyArray<unknown>,
	options: PollOptions,
): PollPage {
	const { cursor, idle, since, until, offset, size } = offsetPlan(poll, position, options)
	const more = field(payload, position.more_field)
	if (
		typeof more !== "boolean" ||
		field(payload, position.offset_field) !== offset ||
		field(payload, position.limit_field) !== size.value ||
		page.length > size.value ||
		(more && page.length !== size.value)
	) {
		throw new Error("Invalid catalog poll page receipt.")
	}
	const items: Array<PollItem> = []
	let last = cursor.scan?.last
	for (const value of page) {
		const { time, item } = itemOf(value, poll)
		const ordinal = field(value, position.ordinal_field)
		if (
			!positiveInteger(ordinal) ||
			(last !== undefined && (time < last.time || (time === last.time && ordinal <= last.ordinal)))
		) {
			throw new Error("Catalog poll items arrived out of order.")
		}
		if (time < since || time > until) {
			throw new Error("Catalog poll item is outside the requested window.")
		}
		last = { time, ordinal }
		// Keep boundary items for the next window, regardless of vendor inclusivity.
		if (!idle && time > cursor.activation && time >= cursor.start && time < until) {
			items.push(item)
		}
	}
	const { activation, start } = cursor
	if (idle) {
		return { items, cursor: JSON.stringify({ activation, start }) }
	}
	if (!more) {
		return { items, cursor: JSON.stringify({ activation, start: until }) }
	}
	const nextOffset = offset + size.value
	if (last === undefined || nextOffset + size.value > position.max_records) {
		throw new Error("Catalog poll window exceeds the vendor pagination cap.")
	}
	const scan = { end: until, offset: nextOffset, size: size.value, last }
	return { items, cursor: JSON.stringify({ activation, start, scan }) }
}

export function readPollPage(
	source: PollSource,
	id: string,
	payload: unknown,
	headers: Headers,
	options: PollOptions,
): PollPage {
	const poll = definition(source, id)
	const maxPages = poll.cursor.kind === undefined ? poll.cursor.max_pages : undefined
	const page = field(payload, poll.items)
	const limit =
		poll.cursor.kind === "sequence"
			? pageSize(poll, options.maxPageSize ?? 100)?.value
			: (options.maxPageSize ?? (maxPages === undefined ? undefined : 100))
	const maximum = pageSize(poll, limit)?.value ?? 100
	if (!Array.isArray(page) || page.length > maximum) {
		throw new Error("Invalid catalog poll page.")
	}
	if (poll.cursor.kind === "opaque") {
		return readOpaquePage(source, poll, poll.cursor, payload, page, headers, options)
	}
	if (poll.cursor.kind === "sequence") {
		return readSequencePage(poll, poll.cursor, payload, page, options)
	}
	if (poll.cursor.kind === "window_offset") {
		return readOffsetPage(poll, poll.cursor, payload, page, options)
	}

	const nowMs = options.nowMs ?? Date.now()
	if (!validTimestamp(nowMs)) {
		throw new Error("Invalid poll time.")
	}
	const current = decode(options.cursor, nowMs, poll.cursor)
	const cutoff =
		poll.cursor.kind === "watermark" ? nowMs - (poll.cursor.settle_seconds ?? 0) * 1000 : Infinity
	const items: Array<PollItem> = []
	let latestAt = current.latest.at
	let seen = new Set(current.latest.seen)
	let previousTime = 0
	let deferred = false
	for (const value of page) {
		const { time, item } = itemOf(value, poll)
		if (time < previousTime) {
			throw new Error("Catalog poll items arrived out of order.")
		}
		previousTime = time
		if (time > cutoff) {
			deferred = true
			continue
		}
		const seenAt = time === latestAt && seen.has(item.id)
		if (
			options.cursor !== null &&
			time >= current.latest.at &&
			!seenAt &&
			!items.some((row) => row.id === item.id && row.occurredAt === item.occurredAt)
		) {
			items.push(item)
		}
		if (options.cursor === null && time !== latestAt) {
			continue
		}
		if (time > latestAt) {
			latestAt = time
			seen = new Set()
		}
		if (time === latestAt) {
			seen.add(item.id)
		}
	}
	const latest = { at: latestAt, seen: [...seen].sort() }
	const next =
		options.cursor === null || deferred
			? null
			: poll.cursor.kind === "watermark"
				? watermarkPage(poll.cursor, payload, pollRequest(source, id, options).url, current.page)
				: nextPage(headers, poll.cursor.page_parameter, Number(current.page))
	if (
		maxPages !== undefined &&
		((typeof next === "number" && next > maxPages) ||
			(current.page === maxPages && page.length === maximum))
	) {
		throw new Error("Catalog poll exceeds the vendor pagination cap.")
	}
	const cursor = JSON.stringify({
		baseline: next === null ? latest : current.baseline,
		latest,
		page: next ?? 1,
	})
	if (cursor.length > 131_072) {
		throw new Error("Catalog poll cursor is too large.")
	}
	return { items, cursor }
}

export async function readPoll(
	source: PollSource,
	id: string,
	response: Response,
	options: PollOptions,
): Promise<PollPage> {
	if (!response.ok || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		throw new Error("Invalid catalog poll response.")
	}
	const payload = await readJson(response, 512 * 1024)
	return readPollPage(source, id, payload, response.headers, options)
}
