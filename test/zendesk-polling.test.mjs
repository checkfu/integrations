import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { pollRequest, pollSetups, readPoll } from "@checkfu/integrations/polling"
import { validateDefinition } from "@checkfu/integrations/validate"

const zendesk = parse(
	readFileSync(new URL("./fixtures/zendesk-ticket-export.yaml", import.meta.url), "utf8"),
)
const poll = "updated_tickets"
const nowMs = Date.parse("2026-12-07T12:00:00.500Z")
const seconds = Math.floor(nowMs / 1000)
const initial = { settings: { subdomain: "example" }, cursor: null, nowMs, maxPageSize: 4 }
const ticket = (id, generated_timestamp) => ({
	id,
	generated_timestamp,
	updated_at: "2011-05-05T10:38:52Z",
})
const body = (tickets, after_cursor, end_of_stream = true) => ({
	tickets,
	after_cursor,
	end_of_stream,
	after_url: "https://outside.example/path?cursor=wrong&per_page=10000",
})
const read = (data, options = initial) =>
	readPoll(
		zendesk,
		poll,
		Response.json(data, {
			headers: { link: '<https://outside.example/path?cursor=wrong>; rel="next"' },
		}),
		options,
	)
const request = (options = initial) => pollRequest(zendesk, poll, options)

void test("Zendesk's documented ticket export starts behind activation and resumes with a query value only", async () => {
	assert.deepEqual(pollSetups("zendesk"), [])
	validateDefinition(zendesk)
	const [setup] = pollSetups(zendesk)
	assert.equal(setup.id, poll)
	assert.equal(setup.credential, "ticket_export")
	assert.deepEqual(
		setup.settings.map(({ id }) => id),
		["subdomain"],
	)
	assert.deepEqual(zendesk.reference.credentials[setup.credential].scopes, ["tickets:read"])
	assert.equal(request().redirect, "manual")
	assert.equal(request().headers.has("authorization"), false)
	const url = new URL(request().url)
	assert.equal(url.origin, "https://example.zendesk.com")
	assert.equal(url.pathname, "/api/v2/incremental/tickets/cursor")
	assert.deepEqual(Object.fromEntries(url.searchParams), {
		per_page: "4",
		start_time: String(seconds - 61),
	})
	assert.equal(new URL(request({ ...initial, nowMs: 0 }).url).searchParams.get("start_time"), "0")

	const vendor = zendesk.reference.surfaces.poll[0].examples[0]
	const qualified = await read(vendor.body)
	assert.deepEqual(qualified.items, [])
	assert.deepEqual(JSON.parse(qualified.cursor), {
		activation: nowMs,
		token: "MTU3NjYxMzUzOS4wfHw0Njd8",
	})
	const resume = new URL(request({ ...initial, cursor: qualified.cursor }).url)
	assert.equal(resume.origin + resume.pathname, url.origin + url.pathname)
	assert.deepEqual(Object.fromEntries(resume.searchParams), {
		per_page: "4",
		cursor: "MTU3NjYxMzUzOS4wfHw0Njd8",
	})
})

void test("opaque pages retain the initial cutoff and use ticket generation time across pages", async () => {
	const first = await read(body([ticket(1, seconds - 1)], "opaque/one+=&start_time=0", false))
	assert.deepEqual(first.items, [])
	const continued = { ...initial, cursor: first.cursor, nowMs: nowMs + 600_000 }
	const query = new URL(request(continued).url).searchParams
	assert.deepEqual(Object.fromEntries(query), {
		per_page: "4",
		cursor: "opaque/one+=&start_time=0",
	})
	const second = await read(
		body(
			[ticket(2, seconds + 3), ticket(3, seconds), ticket(4, seconds + 1), ticket(4, seconds + 1)],
			"opaque-two",
			false,
		),
		continued,
	)
	assert.deepEqual(
		second.items.map(({ id, occurredAt }) => [id, occurredAt]),
		[
			["2", "2026-12-07T12:00:03.000Z"],
			["4", "2026-12-07T12:00:01.000Z"],
		],
	)
	assert.deepEqual(JSON.parse(second.cursor), { activation: nowMs, token: "opaque-two" })
	const third = await read(body([ticket(5, seconds + 2)], "opaque-three"), {
		...continued,
		cursor: second.cursor,
	})
	assert.equal(third.items[0]?.id, "5")
	assert.equal(JSON.parse(third.cursor).activation, nowMs)
})

void test("empty terminal opaque pages preserve their first start, previous token, or newly issued token", async () => {
	const elapsed = { ...initial, nowMs: nowMs + 600_000 }
	const empty = await read(body([], null))
	assert.deepEqual(JSON.parse(empty.cursor), { activation: nowMs, token: null })
	const repeated = { ...elapsed, cursor: empty.cursor }
	assert.equal(request(repeated).url, request().url)
	assert.deepEqual(await read(body([], undefined), repeated), empty)
	const issued = await read(body([], "lingering-token"), repeated)
	const continued = { ...repeated, cursor: issued.cursor }
	assert.deepEqual(await read(body([], null), continued), issued)
	assert.deepEqual(await read(body([ticket(1, seconds)], "lingering-token"), continued), issued)
	const delayed = await read(body([ticket(1, seconds + 1)], "fresh-token"), continued)
	assert.equal(delayed.items[0]?.id, "1")
	assert.equal(JSON.parse(delayed.cursor).activation, nowMs)
})

void test("first opaque read defers any post-activation rows without advancing past them", async () => {
	const delayed = body([ticket(1, seconds + 1)], "next-token")
	const boot = await read(delayed)
	assert.deepEqual(boot, { items: [], cursor: JSON.stringify({ activation: nowMs, token: null }) })
	const continued = { ...initial, cursor: boot.cursor, nowMs: nowMs + 600_000 }
	assert.equal(request(continued).url, request().url)
	const next = await read(delayed, continued)
	assert.equal(next.items[0]?.id, "1")
	assert.equal(JSON.parse(next.cursor).token, "next-token")
})

void test("opaque pages fail closed on invalid token, terminal flag, or stalled progress", async () => {
	const boot = await read(body([], "old-token"))
	const continued = { ...initial, cursor: boot.cursor }
	for (const token of [null, "old-token"]) {
		await assert.rejects(read(body([ticket(1, seconds + 1)], token), continued), /cursor/u)
		await assert.rejects(read(body([], token, false), continued), /cursor/u)
	}
	for (const token of ["", "bad\r\n", "a".repeat(2049), { token: "nested" }]) {
		await assert.rejects(read(body([], token)), /cursor/u)
		assert.throws(
			() => request({ ...initial, cursor: JSON.stringify({ activation: nowMs, token }) }),
			/cursor/u,
		)
	}
	// @ts-expect-error -- a string end_of_stream flag is an invalid vendor page on purpose
	await assert.rejects(read(body([], "next-token", "false")), /page/u)
	await assert.rejects(read(body([ticket(1, "not-a-timestamp")], "next-token")), /item/u)
	await assert.rejects(
		read(body([ticket(1, seconds), ticket(2, seconds)], "next-token"), {
			...continued,
			maxPageSize: 1,
		}),
		/page/u,
	)
	for (const cursor of [
		"[]",
		JSON.stringify({ activation: -1, token: null }),
		JSON.stringify({ token: null }),
	]) {
		assert.throws(() => request({ ...initial, cursor }), /cursor/u)
	}
})

void test("private opaque definitions reject managed query collisions and invalid delays", () => {
	const custom = structuredClone(zendesk)
	const definition = custom.reference.surfaces.poll[0]
	definition.query.start_time = 1
	assert.throws(() => validateDefinition(custom), /query/u)
	assert.throws(() => pollRequest(custom, poll, initial), /cursor/u)
	delete definition.query.start_time
	definition.cursor.initial_delay_seconds = 0
	assert.throws(() => validateDefinition(custom), /cursor/u)
})
