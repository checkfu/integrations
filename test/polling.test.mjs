import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { readdirSync, readFileSync } from "node:fs"
import { parse } from "yaml"
import { pollRequest, readPoll } from "@checkfu/integrations/polling"
import { defineService, validateDefinition } from "@checkfu/integrations/validate"
import airtable from "@checkfu/integrations/services/airtable"
import { manualWebhookSetup } from "@checkfu/integrations/webhook-setup"
import * as webhook from "@checkfu/integrations/webhooks"
const {
	verifyWebhook,
	verifyWebhookPoll,
	webhookPoll,
	webhookPollCatchUpSeconds,
	webhookPollEvent,
} = webhook

const folder = new URL("../catalog/services/", import.meta.url)
const polls = readdirSync(folder)
	.filter((name) => name.endsWith(".yaml"))
	.flatMap((name) => {
		const definition = parse(readFileSync(new URL(name, folder), "utf8"))
		return (definition.reference.surfaces.poll ?? []).map((poll) => [definition, poll])
	})

void test("opaque Link streams bind continuation to the initial route and checkpoint empty pages", async () => {
	const definition = parse(readFileSync(new URL("airtable.yaml", folder), "utf8"))
	const {
		poll: [poll],
		...surfaces
	} = definition.reference.surfaces
	const source = defineService({
		format: 1,
		name: "Private Link stream",
		id: "private-link-stream",
		reference: {
			...definition.reference,
			surfaces: {
				api: surfaces.api,
				poll: [
					{
						...poll,
						request: "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads",
						items: "",
						cursor: {
							kind: "opaque",
							parameter: "after",
							initial_parameter: "since",
							initial_unit: "iso",
							stream_link_header: "link",
						},
					},
				],
			},
		},
	})
	const id = poll.id
	const options = {
		inputs: { baseId: "app00000000000000", webhookId: "ach00000000000000" },
		cursor: null,
		nowMs: Date.parse("2026-12-07T12:00:00Z"),
	}
	const target = new URL(pollRequest(source, id, options).url)
	const link = (token) => {
		const next = new URL(target)
		next.search = new URLSearchParams({ after: token, attacker: "unused" }).toString()
		return `<${next.href}>; rel="next"`
	}
	const reply = (body, next) =>
		Response.json(body, {
			headers: { link: `<${target.href}>; rel="self", ${next}` },
		})
	const item = { baseTransactionNumber: 1, timestamp: "2026-12-07T12:00:02Z" }
	const boot = await readPoll(source, id, reply([item], link("first")), options)
	assert.deepEqual(boot.items, [])
	assert.equal(boot.hasMore, true)
	assert.equal(pollRequest(source, id, { ...options, cursor: boot.cursor }).url, target.href)

	const live = { ...options, cursor: boot.cursor }
	const page = await readPoll(source, id, reply([item], link("first")), live)
	assert.deepEqual(
		page.items.map(({ id }) => id),
		["1"],
	)
	assert.equal(page.hasMore, true)
	const next = { ...options, cursor: page.cursor }
	const nextUrl = new URL(pollRequest(source, id, next).url)
	assert.equal(nextUrl.pathname, target.pathname)
	assert.equal(nextUrl.searchParams.get("after"), "first")
	assert.equal(nextUrl.searchParams.get("attacker"), null)
	assert.equal(nextUrl.searchParams.get("limit"), "10")
	assert.equal(nextUrl.searchParams.get("since"), null)
	const empty = await readPoll(source, id, reply([], link("advanced")), next)
	assert.deepEqual(empty.items, [])
	assert.equal(empty.hasMore, false)
	assert.equal(
		new URL(pollRequest(source, id, { ...next, cursor: empty.cursor }).url).searchParams.get(
			"after",
		),
		"advanced",
	)
	assert.deepEqual(await readPoll(source, id, reply([], link("first")), next), {
		items: [],
		cursor: page.cursor,
		hasMore: false,
	})
	await assert.rejects(readPoll(source, id, Response.json([]), next), /continuation/u)
	for (const invalid of [
		link("first"),
		link("second").replace(target.host, "outside.example"),
		link("second").replace("/webhooks/", "/other/"),
		link("second").replace("after=second", "after=second&after=third"),
		link("second").replace('rel="next"', 'rel="next'),
		`${link("second")}, ${link("third")}`,
	]) {
		await assert.rejects(
			readPoll(source, id, reply([item], invalid), next),
			/continuation|advance/u,
		)
	}
})

void test("catalog and custom poll examples make the same requests and suppress existing items", async () => {
	assert.ok(polls.length >= 2)
	for (const [definition, poll] of polls) {
		const service = definition.id
		const custom = defineService({ ...definition, format: 1, id: "custom-poll-example" })
		for (const example of poll.examples) {
			const nowMs = Date.parse(example.start)
			const options = {
				inputs: example.inputs,
				settings: example.settings,
				cursor: null,
				nowMs,
				maxPageSize: example.max_page_size,
			}
			const request = pollRequest(service, poll.id, options)
			assert.equal(request.method, "GET", service)
			assert.equal(request.redirect, "manual", service)
			assert.equal(request.headers.has("authorization"), false, service)
			assert.equal(new URL(request.url).hostname, example.host, service)
			const context = `${service}.${poll.id} (${example.source})`
			assert.ok(example.request, `Missing request expectation for ${context}`)
			assert.equal(request.url, example.request.url, context)
			assert.deepEqual([...request.headers], [...new Headers(example.request.headers)], context)
			const customRequest = pollRequest(custom, poll.id, options)
			assert.equal(customRequest.url, request.url, service)
			assert.equal(customRequest.method, request.method, service)
			assert.equal(customRequest.redirect, request.redirect, service)
			assert.deepEqual([...customRequest.headers], [...request.headers], service)
			const readExample = (source, requestOptions, body = example.body) =>
				readPoll(source, poll.id, Response.json(body, { headers: example.headers }), requestOptions)
			const start = await readExample(service, options)
			assert.deepEqual(await readExample(custom, options), start, service)
			assert.deepEqual(start.items, [], service)
			assert.ok(start.cursor, service)
			if (poll.cursor.kind === "sequence") {
				// A retry of the first request must reproduce the same activation checkpoint.
				assert.deepEqual(await readExample(service, options), start, service)
				continue
			}
			const streaming = poll.cursor.stream_link_header === "link"
			const nextOptions = { ...options, cursor: start.cursor }
			const followup = streaming ? [] : example.body
			const replay = await readExample(service, nextOptions, followup)
			assert.equal(
				pollRequest(custom, poll.id, nextOptions).url,
				pollRequest(service, poll.id, nextOptions).url,
				service,
			)
			assert.deepEqual(await readExample(custom, nextOptions, followup), replay, service)
			if (streaming) {
				assert.equal(replay.hasMore, false, service)
			}
			assert.deepEqual(replay.items, [], service)
			if (poll.cursor.kind === "watermark" && replay.cursor !== start.cursor) {
				const resumed = new URL(
					pollRequest(service, poll.id, { ...options, cursor: replay.cursor }).url,
				)
				assert.ok(resumed.searchParams.get(poll.cursor.page_parameter), service)
				assert.equal(
					resumed.searchParams.get(poll.cursor.parameter),
					new URL(request.url).searchParams.get(poll.cursor.parameter),
					service,
				)
			} else {
				assert.equal(replay.cursor, start.cursor, service)
			}
		}
	}
})

void test("poll examples reject malformed outbound request expectations", () => {
	const definition = structuredClone(airtable)
	const [poll] = definition.reference.surfaces.poll
	const [example] = poll.examples
	for (const request of [
		{ url: "http://example.com/poll" },
		{ url: "https://secret@example.com/poll" },
		{ url: "https://example.com/poll", headers: { accept: 7 } },
		{ url: "https://example.com/poll", body: "{}" },
	]) {
		assert.throws(
			() =>
				validateDefinition({
					...definition,
					reference: {
						...definition.reference,
						surfaces: {
							...definition.reference.surfaces,
							poll: [{ ...poll, examples: [{ ...example, request }] }],
						},
					},
				}),
			/examples\.0\.request/u,
		)
	}
})

void test("numeric continuation positions distinguish split changes and reject lost history", async () => {
	// https://airtable.com/developers/web/api/list-webhook-payloads
	// https://airtable.com/developers/web/api/model/webhooks-payload
	const definition = parse(readFileSync(new URL("airtable.yaml", folder), "utf8"))
	const sources = [definition.id, defineService({ ...definition, id: "custom-ordered-poll" })]
	for (const source of sources) {
		const poll = "webhook_payloads"
		const nowMs = Date.parse("2022-02-02T00:00:00Z")
		const inputs = { baseId: "app00000000000000", webhookId: "ach00000000000000" }
		const initial = { cursor: null, nowMs, inputs, maxPageSize: 2 }
		const request = pollRequest(source, poll, initial)
		assert.equal(
			request.url,
			"https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000/payloads?limit=2&cursor=1",
		)
		assert.equal(request.headers.has("authorization"), false)
		assert.throws(
			() =>
				pollRequest(source, poll, { ...initial, inputs: { ...inputs, webhookId: "../foreign" } }),
			/input/u,
		)

		const old = {
			timestamp: "2022-02-01T21:25:05.663Z",
			baseTransactionNumber: 4,
			payloadFormat: "v0",
		}
		/** @param {number|string} cursor @param {readonly object[]} payloads */
		const page = (cursor, payloads, mightHaveMore = false) =>
			Response.json({ cursor, payloads, mightHaveMore })
		const boot = await readPoll(source, poll, page(5, [old]), initial)
		assert.deepEqual(boot.items, [])
		assert.equal(
			new URL(pollRequest(source, poll, { ...initial, cursor: boot.cursor }).url).searchParams.get(
				"cursor",
			),
			"5",
		)

		const change = { ...old, timestamp: "2022-02-02T00:00:00.001Z", baseTransactionNumber: 42 }
		const split = [
			{ ...change, destroyedTableIds: ["tblFixture1"] },
			{ ...change, destroyedTableIds: ["tblFixture2"] },
		]
		const next = await readPoll(source, poll, page(7, split, true), {
			...initial,
			cursor: boot.cursor,
		})
		assert.deepEqual(
			next.items.map((item) => [item.id, item.payload]),
			[
				["5", split[0]],
				["6", split[1]],
			],
		)
		assert.equal(next.hasMore, true)

		const resumed = { ...initial, cursor: next.cursor }
		const aboveDefault = Array.from({ length: 11 }, () => split[0])
		await assert.rejects(
			readPoll(source, poll, page(18, aboveDefault), {
				cursor: resumed.cursor,
				inputs,
				nowMs,
			}),
			/invalid catalog poll page/iu,
		)
		assert.equal(new URL(pollRequest(source, poll, resumed).url).searchParams.get("cursor"), "7")
		assert.deepEqual(await readPoll(source, poll, page(7, []), resumed), {
			items: [],
			cursor: next.cursor,
			hasMore: false,
		})
		for (const invalid of [
			page(7, split),
			page(8, []),
			page(7, [], true),
			page(9, [split[0]]),
			page("8", [split[0]]),
		]) {
			await assert.rejects(readPoll(source, poll, invalid, resumed), /sequence/u)
		}

		const racing = await readPoll(source, poll, page(8, [old, split[0]]), initial)
		assert.deepEqual(racing.items, [])
		assert.equal(racing.hasMore, true)
		const catchUp = await readPoll(source, poll, page(8, [old, split[0]]), {
			...initial,
			cursor: racing.cursor,
		})
		assert.deepEqual(
			catchUp.items.map(({ id }) => id),
			["7"],
		)
	}
})

void test("GitHub pages keep a stable since value and preserve separate events with the same update time", async () => {
	const source = "github"
	const poll = "updated_issues"
	const nowMs = Date.parse("2026-12-07T12:00:00Z")
	const inputs = { owner: "fixture", repo: "sample" }
	const boot = await readPoll(source, poll, Response.json([]), { cursor: null, nowMs })
	assert.equal(
		boot.cursor,
		`{"baseline":{"at":${nowMs},"seen":[]},"latest":{"at":${nowMs},"seen":[]},"page":1}`,
	)
	const sample = [
		{ id: 1, updated_at: "2026-12-07T12:00:01Z" },
		{ id: 2, updated_at: "2026-12-07T12:00:01Z" },
	]
	const firstUrl = new URL(pollRequest(source, poll, { inputs, cursor: boot.cursor }).url)
	assert.equal(firstUrl.searchParams.get("since"), "2026-12-07T11:59:59Z")
	assert.equal(firstUrl.searchParams.get("page"), null)
	const firstPage = await readPoll(
		source,
		poll,
		Response.json(sample.slice(0, 1), {
			headers: { link: '<https://outside.example/items?page=2>; rel="next"' },
		}),
		{ cursor: boot.cursor },
	)
	assert.deepEqual(
		firstPage.items.map(({ id }) => id),
		["1"],
	)
	assert.equal(
		firstPage.cursor,
		`{"baseline":{"at":${nowMs},"seen":[]},"latest":{"at":${nowMs + 1000},"seen":["1"]},"page":2}`,
	)
	const secondUrl = new URL(pollRequest(source, poll, { inputs, cursor: firstPage.cursor }).url)
	assert.equal(secondUrl.origin, firstUrl.origin)
	assert.equal(secondUrl.searchParams.get("since"), firstUrl.searchParams.get("since"))
	assert.equal(secondUrl.searchParams.get("page"), "2")
	const secondPage = await readPoll(source, poll, Response.json(sample), {
		cursor: firstPage.cursor,
	})
	assert.deepEqual(
		secondPage.items.map(({ id }) => id),
		["2"],
	)
	const retry = await readPoll(source, poll, Response.json(sample), { cursor: secondPage.cursor })
	assert.deepEqual(retry, { items: [], cursor: secondPage.cursor })
})

void test("bounded numeric pages refuse invalid sizes and ambiguous vendor truncation", async () => {
	const source = /** @type {any} */ (
		structuredClone((await import("@checkfu/integrations/services/github")).default)
	)
	const poll = source.reference.surfaces.poll[0]
	poll.minimum_page_size = 1
	poll.cursor.max_pages = 2
	poll.query.per_page = 2
	const inputs = { owner: "sample", repo: "project" }
	const nowMs = Date.parse("2026-12-07T12:00:00Z")
	const start = await readPoll(source, poll.id, Response.json([]), { cursor: null, nowMs, inputs })
	const options = { cursor: start.cursor, nowMs, inputs }
	poll.minimum_page_size = 2
	assert.throws(() => pollRequest(source, poll.id, { ...options, maxPageSize: 1 }), /page size/u)
	const firstUrl = new URL(pollRequest(source, poll.id, options).url)
	firstUrl.searchParams.set("page", "2")
	const rows = [1, 2].map((id) => ({ id, updated_at: "2026-12-07T12:00:01Z" }))
	const first = await readPoll(
		source,
		poll.id,
		Response.json(rows, {
			headers: { link: `<${firstUrl.href}>; rel="next"` },
		}),
		options,
	)
	const secondOptions = { ...options, cursor: first.cursor }
	assert.equal(
		new URL(pollRequest(source, poll.id, secondOptions).url).searchParams.get("page"),
		"2",
	)
	await assert.rejects(
		readPoll(source, poll.id, Response.json(rows), secondOptions),
		/pagination cap/u,
	)
	const last = { id: 3, updated_at: "2026-12-07T12:00:03Z" }
	const second = await readPoll(source, poll.id, Response.json([last]), secondOptions)
	assert.deepEqual(
		second.items.map(({ id }) => id),
		["3"],
	)
	firstUrl.searchParams.set("page", "3")
	await assert.rejects(
		readPoll(
			source,
			poll.id,
			Response.json([last], {
				headers: { link: `<${firstUrl.href}>; rel="next"` },
			}),
			secondOptions,
		),
		/pagination cap/u,
	)
})

void test("a Bitbucket pull request page continues at the same time filter and repository", async () => {
	const options = {
		inputs: { workspace: "atlassian", repo_slug: "aui" },
		cursor: null,
		nowMs: Date.parse("2014-01-01T00:00:00.001Z"),
		maxPageSize: 50,
	}
	const id = "updated_pull_requests"
	const initialUrl = new URL(pollRequest("bitbucket", id, options).url)
	assert.equal(initialUrl.searchParams.get("pagelen"), "10")
	assert.equal(initialUrl.searchParams.get("q"), "updated_on >= 2014-01-01T00:00:00.000Z")
	const boot = await readPoll("bitbucket", id, Response.json({ values: [] }), options)
	const nextLink = new URL(initialUrl)
	nextLink.searchParams.set("page", "2")
	const first = await readPoll(
		"bitbucket",
		id,
		Response.json({
			values: [{ id: 552, updated_on: "2014-01-03T03:18:10.969589+00:00", state: "MERGED" }],
			next: nextLink.href,
		}),
		{ ...options, nowMs: Date.parse("2014-01-04T00:00:00Z"), cursor: boot.cursor },
	)
	assert.deepEqual(
		first.items.map(({ id }) => id),
		["552"],
	)
	assert.equal(
		pollRequest("bitbucket", id, { ...options, cursor: first.cursor }).url,
		nextLink.href,
	)
})

void test("opaque continuation links can read literal field names and retain a terminal checkpoint", async () => {
	const options = {
		settings: { organization: "fabrikam" },
		inputs: { project: "Fabrikam-Fiber-Git" },
		cursor: null,
		nowMs: Date.parse("2015-06-23T18:25:16.000Z"),
	}
	const service = "azure-devops"
	const id = "work_item_revisions"
	const initialUrl = new URL(pollRequest(service, id, options).url)
	assert.equal(initialUrl.searchParams.get("startDateTime"), "2015-06-23T18:25:16.000Z")
	assert.equal(initialUrl.searchParams.get("continuationToken"), null)
	const boot = await readPoll(
		service,
		id,
		Response.json({ values: [], isLastBatch: true }),
		options,
	)
	const active = { ...options, cursor: boot.cursor }
	// Microsoft documents a semicolon-delimited checkpoint in this response family.
	const link = new URL(initialUrl.href)
	link.search = "?api-version=2.0&continuationToken=813;350;1&fields=System.Description"
	const document = {
		values: [{ id: 3, rev: 8, fields: { "System.ChangedDate": "2015-06-23T18:25:16.137Z" } }],
		nextLink: link.href,
		isLastBatch: true,
	}
	const page = await readPoll(service, id, Response.json(document), active)
	assert.deepEqual(
		page.items.map(({ id, occurredAt }) => [id, occurredAt]),
		[["3", "2015-06-23T18:25:16.137Z"]],
	)
	const nextOptions = { ...active, cursor: page.cursor }
	const next = new URL(pollRequest(service, id, nextOptions).url)
	assert.equal(next.pathname, initialUrl.pathname)
	assert.equal(next.searchParams.get("api-version"), "7.1")
	assert.equal(next.searchParams.get("fields"), initialUrl.searchParams.get("fields"))
	assert.equal(next.searchParams.get("continuationToken"), "813;350;1")
	assert.equal(next.searchParams.get("startDateTime"), null)
	const idle = await readPoll(service, id, Response.json({ ...document, values: [] }), nextOptions)
	assert.deepEqual(idle, { items: [], cursor: page.cursor })
	const escaped = link.href.replace("/Fabrikam-Fiber-Git/", "/another-project/")
	await assert.rejects(
		readPoll(service, id, Response.json({ ...document, nextLink: escaped }), active),
		/continuation/u,
	)
})

void test("watermark polls reuse a bounded vendor token with the same scope and reset it after the terminal page", async () => {
	const source = (await import("@checkfu/integrations/services/github")).default
	const custom = /** @type {any} */ (structuredClone(source))
	const poll = custom.reference.surfaces.poll[0]
	poll.cursor = {
		kind: "watermark",
		parameter: "filter",
		page_parameter: "page[cursor]",
		precision_ms: 1000,
		next: { link_field: "links.next" },
		value_template: "greater-or-equal(updated,{watermark})",
	}
	poll.items = "data"
	const nowMs = Date.parse("2026-12-07T12:00:00Z")
	const options = { inputs: { owner: "fixture", repo: "chosen" }, cursor: null, nowMs }
	const empty = { data: [], links: { next: null } }
	const boot = await readPoll(custom, poll.id, Response.json(empty), options)
	const active = { ...options, nowMs: nowMs + 10_000, cursor: boot.cursor }
	const requested = new URL(pollRequest(custom, poll.id, active).url)
	assert.equal(
		requested.searchParams.get("filter"),
		"greater-or-equal(updated,2026-12-07T11:59:59Z)",
	)
	assert.equal(requested.searchParams.has("page[cursor]"), false)
	const event = { id: 1, updated_at: "2026-12-07T12:00:02Z" }
	const first = new URL(requested)
	first.pathname += "/"
	first.search = "?page%5Bcursor%5D=receipt%3D&state=closed"
	const continuation = (link) => ({ data: [event], links: { next: link } })
	const firstPage = await readPoll(custom, poll.id, Response.json(continuation(first.href)), active)
	assert.deepEqual(
		firstPage.items.map(({ id }) => id),
		["1"],
	)
	const secondOptions = { ...active, cursor: firstPage.cursor }
	const second = new URL(pollRequest(custom, poll.id, secondOptions).url)
	assert.equal(second.pathname, requested.pathname)
	assert.equal(second.searchParams.get("filter"), requested.searchParams.get("filter"))
	assert.equal(second.searchParams.get("state"), requested.searchParams.get("state"))
	assert.equal(second.searchParams.get("page[cursor]"), "receipt=")
	for (const link of [
		first.href.replace("api.github.com", "outside.example"),
		first.href.replace("/chosen/", "/outside/"),
		first.href + "&page%5Bcursor%5D=duplicate",
	]) {
		await assert.rejects(
			readPoll(custom, poll.id, Response.json(continuation(link)), active),
			/continuation/u,
		)
	}
	await assert.rejects(
		readPoll(custom, poll.id, Response.json(continuation(first.href)), secondOptions),
		/continuation/u,
	)
	const next = { id: 2, updated_at: "2026-12-07T12:00:04Z" }
	const terminal = await readPoll(
		custom,
		poll.id,
		Response.json({ data: [event, next] }),
		secondOptions,
	)
	assert.deepEqual(
		terminal.items.map(({ id }) => id),
		["2"],
	)
	const nextRound = new URL(
		pollRequest(custom, poll.id, { ...active, cursor: terminal.cursor }).url,
	)
	assert.equal(
		nextRound.searchParams.get("filter"),
		"greater-or-equal(updated,2026-12-07T12:00:03Z)",
	)
	assert.equal(nextRound.searchParams.has("page[cursor]"), false)
})

void test("watermark polls defer unsettled rows without retaining a continuation past them", async () => {
	const source = (await import("@checkfu/integrations/services/github")).default
	const custom = /** @type {any} */ (structuredClone(source))
	const poll = custom.reference.surfaces.poll[0]
	poll.cursor = {
		kind: "watermark",
		parameter: "occurred_at[after]",
		page_parameter: "offset",
		precision_ms: 1000,
		unit: "s",
		settle_seconds: 300,
		next: { token_field: "next_offset" },
	}
	poll.items = "data"
	const nowMs = Date.parse("2026-12-07T12:00:00Z")
	const options = { inputs: { owner: "fixture", repo: "chosen" }, cursor: null, nowMs }
	const start = await readPoll(custom, poll.id, Response.json({ data: [] }), options)
	const ready = { id: 1, updated_at: "2026-12-07T12:00:02.123456Z" }
	const unsettled = { id: 2, updated_at: "2026-12-07T12:00:04Z" }
	const active = { ...options, nowMs: nowMs + 303_000, cursor: start.cursor }
	const continuation = await readPoll(
		custom,
		poll.id,
		Response.json({ data: [ready], next_offset: "next" }),
		active,
	)
	assert.equal(
		new URL(
			pollRequest(custom, poll.id, { ...active, cursor: continuation.cursor }).url,
		).searchParams.get("offset"),
		"next",
	)
	const page = await readPoll(
		custom,
		poll.id,
		Response.json({ data: [unsettled], next_offset: "later" }),
		{
			...active,
			cursor: continuation.cursor,
		},
	)
	assert.deepEqual(
		continuation.items.map(({ occurredAt }) => occurredAt),
		["2026-12-07T12:00:02.123Z"],
	)
	assert.deepEqual(page.items, [])
	const restarted = new URL(pollRequest(custom, poll.id, { ...active, cursor: page.cursor }).url)
	assert.equal(restarted.searchParams.get("occurred_at[after]"), String(nowMs / 1000 + 1))
	assert.equal(restarted.searchParams.has("offset"), false)
	const later = await readPoll(custom, poll.id, Response.json({ data: [ready, unsettled] }), {
		...active,
		nowMs: nowMs + 305_000,
		cursor: page.cursor,
	})
	assert.deepEqual(
		later.items.map(({ id }) => id),
		["2"],
	)
})

void test("GitLab project merge requests, pipelines and deployments poll in update order", async () => {
	for (const [
		id,
		endpoint,
		itemId,
		updatedAt,
	] of /** @type {Array<[string, string, number, string]>} */ ([
		["updated_merge_requests", "merge_requests", 1, "2017-04-29T08:46:00.000Z"],
		["updated_pipelines", "pipelines", 47, "2016-08-11T11:32:35.169Z"],
		["updated_deployments", "deployments", 41, "2016-08-11T07:38:12.414Z"],
	])) {
		const nowMs = Date.parse(updatedAt) - 1
		const options = {
			inputs: { project_id: "1" },
			settings: { host: "gitlab.com" },
			nowMs,
			cursor: null,
		}
		const initial = await readPoll("gitlab", id, Response.json([]), options)
		const request = pollRequest("gitlab", id, { ...options, cursor: initial.cursor })
		const url = new URL(request.url)
		assert.equal(url.pathname, "/api/v4/projects/1/" + endpoint)
		assert.equal(url.searchParams.get("order_by"), "updated_at")
		assert.equal(url.searchParams.get("sort"), "asc")
		assert.equal(url.searchParams.get("updated_after"), new Date(nowMs - 1).toISOString())
		const page = await readPoll(
			"gitlab",
			id,
			Response.json([{ id: itemId, updated_at: updatedAt }]),
			{
				...options,
				cursor: initial.cursor,
			},
		)
		assert.deepEqual(
			page.items.map(({ id, occurredAt }) => [id, occurredAt]),
			[[String(itemId), updatedAt]],
		)
		const retry = await readPoll(
			"gitlab",
			id,
			Response.json([{ id: itemId, updated_at: updatedAt }]),
			{
				...options,
				cursor: page.cursor,
			},
		)
		assert.deepEqual(retry, { items: [], cursor: page.cursor })
	}
})

void test("GitHub comment polls separate issues from review comments and keep edited comments", async () => {
	const updatedAt = "2011-04-14T16:00:49Z"
	const nowMs = Date.parse(updatedAt) - 1000
	const options = { inputs: { owner: "octocat", repo: "Hello-World" }, nowMs, cursor: null }
	for (const [poll, path, id] of /** @type {Array<[string, string, number]>} */ ([
		["updated_issue_comments", "issues/comments", 1],
		["updated_review_comments", "pulls/comments", 10],
	])) {
		const bootstrap = await readPoll("github", poll, Response.json([]), options)
		const active = { ...options, cursor: bootstrap.cursor }
		const request = pollRequest("github", poll, active)
		const url = new URL(request.url)
		assert.equal(url.pathname, "/repos/octocat/Hello-World/" + path)
		assert.equal(url.searchParams.get("sort"), "updated")
		assert.equal(url.searchParams.get("direction"), "asc")
		assert.equal(url.searchParams.get("since"), "2011-04-14T16:00:47Z")
		const original = { id, updated_at: updatedAt }
		const first = await readPoll("github", poll, Response.json([original]), active)
		assert.deepEqual(
			first.items.map(({ id, occurredAt }) => [id, occurredAt]),
			[[String(id), "2011-04-14T16:00:49.000Z"]],
		)
		const edited = { ...original, updated_at: "2011-04-14T16:00:50Z" }
		const afterEdit = await readPoll("github", poll, Response.json([original, edited]), {
			...options,
			cursor: first.cursor,
		})
		assert.deepEqual(
			afterEdit.items.map(({ id, occurredAt }) => [id, occurredAt]),
			[[String(id), "2011-04-14T16:00:50.000Z"]],
		)
		const retry = await readPoll("github", poll, Response.json([edited]), {
			...options,
			cursor: afterEdit.cursor,
		})
		assert.deepEqual(retry, { items: [], cursor: afterEdit.cursor })
	}
})

void test("poll setup describes the inputs, endpoint settings, and the exact credential", async () => {
	const { pollSetups } = await import("@checkfu/integrations/polling")
	const gitlab = (await import("@checkfu/integrations/services/gitlab")).default
	const setups = pollSetups("gitlab")
	assert.deepEqual(pollSetups(gitlab), setups)
	const custom = /** @type {any} */ (structuredClone(gitlab))
	custom.reference.settings.push({ id: "unused", label: "Unrelated setting" })
	assert.deepEqual(pollSetups(custom), setups)
	const mergeRequests = setups.find((setup) => setup.id === "updated_merge_requests")
	assert.equal(mergeRequests.credential, "legacy_token")
	assert.deepEqual(
		mergeRequests.settings.map((setting) => setting.id),
		["host"],
	)
	assert.deepEqual(
		mergeRequests.inputs.map((input) => input.id),
		["project_id"],
	)
	assert.equal(pollSetups("github")[0].credential, "token")
	assert.deepEqual(pollSetups("github")[0].settings, [])
	assert.deepEqual(pollSetups("toString"), [])
})

void test("hosts can bound a catalog poll page without changing the vendor's default", async () => {
	const options = {
		inputs: { owner: "fixture", repo: "sample" },
		cursor: null,
		nowMs: Date.parse("2026-12-07T12:00:00Z"),
	}
	const original = new URL(pollRequest("github", "updated_issues", options).url)
	const smaller = new URL(
		pollRequest("github", "updated_issues", { ...options, maxPageSize: 25 }).url,
	)
	assert.equal(original.searchParams.get("per_page"), "100")
	assert.equal(smaller.searchParams.get("per_page"), "25")
	assert.equal(smaller.searchParams.get("since"), original.searchParams.get("since"))
	assert.throws(
		() => pollRequest("github", "updated_issues", { ...options, maxPageSize: 0 }),
		/page size/u,
	)
	await assert.rejects(
		readPoll(
			"github",
			"updated_issues",
			Response.json([
				{ id: 1, updated_at: "2026-12-07T12:00:01Z" },
				{ id: 2, updated_at: "2026-12-07T12:00:02Z" },
			]),
			{ ...options, maxPageSize: 1 },
		),
		/page/u,
	)
})

void test("GitLab keeps group issues and both milestone scopes on their documented polling routes", async () => {
	/** @type {Array<[string, string, Record<string, string>, string, number, string]>} */
	const fixtures = [
		[
			"updated_group_issues",
			"/api/v4/groups/4/issues",
			{ group_id: "4" },
			"asc",
			41,
			"2016-01-04T15:31:46.176Z",
		],
		[
			"updated_group_milestones",
			"/api/v4/groups/5/milestones",
			{ group_id: "5" },
			"updated_asc",
			12,
			"2013-10-02T09:24:18.000Z",
		],
		[
			"updated_project_milestones",
			"/api/v4/projects/5/milestones",
			{ project_id: "5" },
			"updated_asc",
			12,
			"2013-10-02T09:24:18.000Z",
		],
	]
	for (const [poll, path, inputs, sort, itemId, updated] of fixtures) {
		const source = "gitlab"
		const settings = { host: "gitlab.com" }
		const nowMs = Date.parse(updated) - 1
		const options = { inputs, settings, nowMs, cursor: null, maxPageSize: 3 }
		const initial = await readPoll(source, poll, Response.json([]), options)
		const active = { ...options, cursor: initial.cursor }
		const request = pollRequest(source, poll, active)
		const url = new URL(request.url)
		assert.equal(url.origin, "https://gitlab.com")
		assert.equal(url.pathname, path)
		assert.equal(url.searchParams.get("sort"), sort)
		assert.equal(url.searchParams.get("order_by"), sort === "asc" ? "updated_at" : null)
		assert.equal(url.searchParams.get("updated_after"), new Date(nowMs - 1).toISOString())
		assert.equal(url.searchParams.get("per_page"), "3")
		const body = [{ id: itemId, updated_at: updated }]
		const page = await readPoll(source, poll, Response.json(body), active)
		assert.deepEqual(
			page.items.map(({ id, occurredAt }) => [id, occurredAt]),
			[[String(itemId), updated]],
		)
		assert.deepEqual(
			await readPoll(source, poll, Response.json(body), { ...active, cursor: page.cursor }),
			{
				items: [],
				cursor: page.cursor,
			},
		)
	}
})

void test("a signed notification wakes only its registered poll and never supplies a delivery identity", async () => {
	const baseId = "app00000000000000"
	const id = "ach00000000000000"
	const timestamp = "2022-02-01T21:25:05.663Z"
	const binding = { id, inputs: { baseId } }
	const secret = Buffer.from("fixture-webhook-signing-key").toString("base64")
	const payload = { base: { id: baseId }, webhook: { id }, timestamp }
	const request = (value = payload, key = secret) => {
		const body = new TextEncoder().encode(JSON.stringify(value))
		const mac = createHmac("sha256", Buffer.from(key, "base64")).update(body).digest("hex")
		return { body, headers: new Headers({ "X-Airtable-Content-MAC": `hmac-sha256=${mac}` }) }
	}
	const prepared = { poll: "webhook_payloads", inputs: { baseId, webhookId: id } }
	assert.equal(manualWebhookSetup("airtable"), null)
	for (const source of ["airtable", defineService({ ...airtable, id: "private-payload-feed" })]) {
		assert.equal(webhookPollEvent(source), "changes")
		assert.deepEqual(webhookPoll(source, binding), prepared)
		assert.deepEqual(await verifyWebhookPoll(source, request(), secret, binding), prepared)
		const delivery = await verifyWebhook(source, request(), secret)
		assert.equal(delivery.ok, true)
		assert.equal(delivery.ok && delivery.id, null)
		assert.equal(delivery.ok && delivery.event, null)
		assert.equal(
			await verifyWebhookPoll(
				source,
				request({ ...payload, base: { id: "app11111111111111" } }),
				secret,
				binding,
			),
			null,
		)
		assert.equal(
			await verifyWebhookPoll(
				source,
				request({ ...payload, webhook: { id: "ach11111111111111" } }),
				secret,
				binding,
			),
			null,
		)
		assert.equal(
			await verifyWebhookPoll(
				source,
				request(payload, Buffer.from("different-secret").toString("base64")),
				secret,
				binding,
			),
			null,
		)
		assert.equal(await verifyWebhookPoll(source, request(), secret, { id, inputs: {} }), null)
		assert.equal(webhookPoll(source, { id, inputs: { baseId: "../another" } }), null)
		assert.equal(webhookPoll(source, { id: "../another", inputs: { baseId } }), null)
	}
	assert.equal(webhookPoll("typeform", binding), null)
})

void test("a registration token can only wake its bound stream without interpreting callback bytes", async () => {
	const definition = parse(readFileSync(new URL("okta.yaml", folder), "utf8"))
	definition.surfaces = { webhook: { setup: "generate" } }
	const events = definition.reference.surfaces.events
	for (const key of ["handshake", "batch", "event_type", "event_id", "occurred_at"]) {
		delete events[key]
	}
	events.notification_poll = { poll: "group_membership_additions", auth: "registration_token" }
	const source = defineService({ ...definition, id: "private-registration-wake" })
	const binding = { id: "bound-registration", inputs: {} }
	const key = "whsec_fixture_registration_key"
	const request = (token, body = '{"eventId":"untrusted","tenant":"untrusted"}') => ({
		headers: new Headers({ authorization: token }),
		body: new TextEncoder().encode(body),
	})
	assert.equal(manualWebhookSetup(source), null)
	assert.equal(webhookPollEvent(source), "group.user_membership.add")
	assert.equal(webhookPollCatchUpSeconds(source), null)
	assert.equal(webhookPollCatchUpSeconds("airtable"), null)
	assert.equal(webhookPollCatchUpSeconds("okta"), 60)
	const planned = { poll: "group_membership_additions", inputs: {} }
	assert.deepEqual(webhookPoll(source, binding), planned)
	assert.deepEqual(await verifyWebhookPoll(source, request(key), key, binding), planned)
	assert.deepEqual(
		await verifyWebhookPoll(source, request(key, "ignored body"), key, binding),
		planned,
	)
	for (const token of ["wrong", `${key}, ${key}`]) {
		assert.equal(await verifyWebhookPoll(source, request(token), key, binding), null)
	}
	assert.equal(await verifyWebhookPoll(source, request(key), key, { ...binding, id: "" }), null)
	const proof = await verifyWebhook(source, request(key), key)
	assert.equal(proof.ok, true)
	assert.equal(proof.ok && proof.id, null)
	assert.equal(proof.ok && proof.event, null)
	for (const change of [
		{ notification_poll: { ...events.notification_poll, subscription_field: "untrusted" } },
		{ notification_poll: { ...events.notification_poll, catch_up_seconds: 0 } },
		{ notification_poll: { ...events.notification_poll, catch_up_seconds: 301 } },
		{ verify: { type: "token", body_field: "token" } },
		{ subscribe: { ...events.subscribe, secret: { from_response: "{token}" } } },
		{ event_id: "{body.eventId}" },
	]) {
		const invalid = structuredClone(definition)
		Object.assign(invalid.reference.surfaces.events, change)
		assert.throws(() => defineService(invalid), /notification poll|secret/iu)
	}
})

void test("notification poll definitions require a signed and fully bound subscription", () => {
	const { reference } = airtable
	const events = reference.surfaces.events
	const rule = events.notification_poll
	for (const invalid of [
		{ notification_poll: { ...rule, input_fields: { baseId: "{header.x-base-id}" } } },
		{ notification_poll: { ...rule, input_fields: { baseId: rule.subscription_field } } },
		{ notification_poll: { ...rule, poll: "absent" } },
		{ verify: { type: "token", header: "x-test-token" } },
	]) {
		const definition = {
			...airtable,
			reference: {
				...reference,
				surfaces: { ...reference.surfaces, events: { ...events, ...invalid } },
			},
		}
		assert.throws(
			() =>
				defineService(
					/** @type {import("@checkfu/integrations/validate").ServiceDefinition} */ (definition),
				),
			/notification poll/iu,
		)
	}
})
