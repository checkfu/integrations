import assert from "node:assert/strict"
import { test } from "node:test"
import { credentialHeaders } from "@checkfu/integrations/api"
import { pollRequest, pollSetups, readPollPage } from "@checkfu/integrations/polling"

const source = "pagerduty"
const poll = "new_incidents"
const activation = Date.parse("2026-12-07T12:00:00.500Z")
const at = (seconds) => new Date(activation - 500 + seconds * 1000).toISOString()
const first = {
	cursor: null,
	nowMs: activation,
	settings: { host: "pagerduty.com" },
	maxPageSize: 2,
}
const incident = (incident_number, seconds, id = `fixture-${incident_number}`) => ({
	id,
	incident_number,
	created_at: at(seconds),
	updated_at: at(99),
})
const receipt = (incidents, more = false, offset = 0, limit = 2) => ({
	incidents,
	more,
	offset,
	limit,
})
const request = (options) => pollRequest(source, poll, options)
const params = (options) => new URL(request(options).url).searchParams
const read = (body, options) =>
	readPollPage(
		source,
		poll,
		body,
		new Headers({
			link: '<https://outside.example/incidents?offset=300>; rel="next"',
		}),
		options,
	)

function activated() {
	return read(receipt([incident(1, -1), incident(2, 0)], true), first)
}

void test("PagerDuty qualifies a regional read-only creation poll with a no-replay bootstrap", () => {
	assert.deepEqual(
		pollSetups(source).map(({ id, credential }) => [id, credential]),
		[[poll, "incident_read_key"]],
	)
	const planned = request(first)
	assert.equal(planned.method, "GET")
	assert.equal(planned.redirect, "manual")
	assert.equal(planned.headers.get("accept"), "application/vnd.pagerduty+json;version=2")
	assert.equal(planned.headers.has("authorization"), false)
	assert.equal(
		new URL(planned.url).origin + new URL(planned.url).pathname,
		"https://api.pagerduty.com/incidents",
	)
	assert.deepEqual(Object.fromEntries(params(first)), {
		sort_by: "created_at:asc,incident_number:asc",
		time_zone: "UTC",
		limit: "2",
		since: at(-1),
		until: at(0),
		offset: "0",
	})
	assert.equal(
		new URL(request({ ...first, settings: { host: "eu.pagerduty.com" } }).url).host,
		"api.eu.pagerduty.com",
	)
	assert.throws(() => request({ ...first, settings: { host: "other.pagerduty.com" } }), /setting/u)
	assert.equal(
		credentialHeaders(source, "incident_read_key", { token: "fixture-key" }).get("authorization"),
		"Token token=fixture-key",
	)
	assert.deepEqual(activated(), {
		items: [],
		cursor: JSON.stringify({ activation, start: activation - 500 }),
	})
})

void test("PagerDuty keeps its earliest-first window and request limit fixed through pages and retries", () => {
	const active = { ...first, cursor: activated().cursor, nowMs: Date.parse(at(5)) }
	const firstPage = receipt([incident(2, 0), incident(3, 1)], true)
	const second = read(firstPage, active)
	assert.deepEqual(read(firstPage, active), second)
	assert.deepEqual(
		second.items.map((item) => item.id),
		["fixture-3"],
	)
	const late = { ...active, cursor: second.cursor, nowMs: Date.parse(at(3608)), maxPageSize: 4 }
	assert.equal(params(late).get("since"), params(active).get("since"))
	assert.equal(params(late).get("until"), at(5))
	assert.equal(params(late).get("limit"), "2")
	assert.equal(params(late).get("offset"), "2")
	assert.equal(new URL(request(late).url).host, "api.pagerduty.com")
	const last = read(receipt([incident(4, 1), incident(5, 4)], false, 2), late)
	assert.deepEqual(
		last.items.map((item) => [item.id, item.occurredAt]),
		[
			["fixture-4", at(1)],
			["fixture-5", at(4)],
		],
	)
	assert.deepEqual(JSON.parse(last.cursor), { activation, start: Date.parse(at(5)) })
	const next = { ...active, cursor: last.cursor, nowMs: Date.parse(at(8)) }
	assert.equal(params(next).get("since"), at(4))
	assert.equal(params(next).get("until"), at(8))
	assert.deepEqual(read(receipt([incident(5, 4)]), next).items, [])
})

void test("an incident exactly at the end is eligible in the next window under either vendor bound convention", () => {
	const opened = { ...first, cursor: activated().cursor, nowMs: Date.parse(at(5)) }
	for (const rows of [[incident(3, 4)], [incident(3, 4), incident(4, 5)]]) {
		const finished = read(receipt(rows), opened)
		assert.deepEqual(
			finished.items.map((item) => item.id),
			["fixture-3"],
		)
		const next = { ...opened, cursor: finished.cursor, nowMs: Date.parse(at(8)) }
		assert.equal(params(next).get("since"), at(4))
		const after = read(receipt([incident(3, 4), incident(4, 5)]), next)
		assert.deepEqual(
			after.items.map((item) => item.id),
			["fixture-4"],
		)
	}
})

void test("PagerDuty rejects ambiguous ordering and invalid or missing vendor receipts", () => {
	const active = { ...first, cursor: activated().cursor, nowMs: Date.parse(at(5)) }
	assert.throws(() => read({ incidents: [] }, first), /receipt/u)
	for (const bad of [
		receipt([], false, 1),
		receipt([], false, 0, 3),
		// @ts-expect-error -- a string "more" flag is an invalid vendor receipt on purpose
		receipt([], "true"),
		receipt([incident(3, 1)], true),
		receipt([incident(3, 1), incident(4, 2), incident(5, 3)], false),
	]) {
		assert.throws(() => read(bad, active), /receipt|page/u)
	}
	for (const bad of [
		receipt([incident(3, 2), incident(4, 1)]),
		receipt([incident(4, 1), incident(3, 1)]),
		receipt([incident(3, 1), incident(3, 1, "another")]),
		receipt([incident(3, 6)]),
		receipt([{ ...incident(3, 1), incident_number: "3" }]),
	]) {
		assert.throws(() => read(bad, active), /order|window/u)
	}
	const pending = read(receipt([incident(3, 1), incident(4, 2)], true), active)
	const next = { ...active, cursor: pending.cursor }
	assert.throws(() => read(receipt([incident(4, 2)], false, 2), next), /order/u)
	assert.throws(() => request({ ...next, maxPageSize: 1 }), /page size/u)
})

void test("PagerDuty fails closed when the next offset would cross the vendor's 10,000-row cap", () => {
	const { activation, start } = JSON.parse(activated().cursor)
	const scan = {
		end: Date.parse(at(8)),
		offset: 9998,
		size: 2,
		last: { time: Date.parse(at(1)), ordinal: 9998 },
	}
	const active = { ...first, cursor: JSON.stringify({ activation, start, scan }) }
	assert.equal(params(active).get("offset"), "9998")
	const rows = [incident(9999, 1), incident(10_000, 1)]
	assert.throws(() => read(receipt(rows, true, 9998), active), /cap/u)
	assert.deepEqual(
		read(receipt(rows, false, 9998), active).items.map((item) => item.id),
		["fixture-9999", "fixture-10000"],
	)
	assert.throws(
		() =>
			request({
				...active,
				cursor: JSON.stringify({ activation, start, scan: { ...scan, offset: 10_000 } }),
			}),
		/cursor/u,
	)
})

void test("PagerDuty caps catch-up windows without changing the original activation", () => {
	const active = { ...first, cursor: activated().cursor, nowMs: Date.parse(at(7200)) }
	assert.equal(params(active).get("until"), at(3600))
	const caught = read(receipt([]), active)
	assert.deepEqual(JSON.parse(caught.cursor), { activation, start: Date.parse(at(3600)) })
	const next = { ...active, cursor: caught.cursor }
	assert.equal(params(next).get("since"), at(3599))
	assert.equal(params(next).get("until"), at(7200))
})
