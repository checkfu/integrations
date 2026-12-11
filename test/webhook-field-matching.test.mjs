import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const secret = "whsec_" + Buffer.alloc(32, 6).toString("base64")
const nowMs = Date.parse("2026-12-07T00:00:00Z")
const delivery = "event_one"
const project = "project_one"
const payload = {
	id: delivery,
	type: "message.received",
	projectId: project,
	data: { projectId: project },
}
const signing = new Webhook(secret)

/** @typedef {Partial<import("@checkfu/integrations/validate").EventsSurface>} EventsOverrides */
/** @typedef {import("@checkfu/integrations/webhooks").VerifiedWebhook} VerifiedWebhook */

/**
 * @param {EventsOverrides} [overrides]
 * @returns {any} a private definition with only the fields webhook verification reads
 */
function definition(overrides = {}) {
	return {
		id: "application-test",
		name: "Application test",
		surfaces: { webhook: { setup: "import" } },
		reference: {
			surfaces: {
				events: {
					verify: { type: "standard_webhooks" },
					event_type: "{body.type}",
					event_id: "{body.id}",
					require_equal: [
						["{header.webhook-id}", "{body.id}"],
						["{body.projectId}", "{body.data.projectId}"],
					],
					...overrides,
				},
			},
		},
	}
}

function verify(event, source = definition()) {
	return verifyRaw(JSON.stringify(event), source)
}

function verifyRaw(raw, source) {
	const headers = new Headers({
		"webhook-id": delivery,
		"webhook-timestamp": String(nowMs / 1000),
		"webhook-signature": signing.sign(delivery, new Date(nowMs), raw),
		"x-project": project,
	})
	return verifyWebhook(source, { headers, body: Buffer.from(raw) }, secret, { nowMs })
}

void test("signed header and body coordinates must match before routing an event", async () => {
	const valid = await verify(payload)
	assert.equal(valid.ok, true)
	assert.equal(valid.id, delivery)

	for (const mismatched of [
		{ ...payload, id: "event_two" },
		{ ...payload, data: { projectId: "project_two" } },
		{ ...payload, projectId: undefined, data: {} },
	]) {
		assert.deepEqual(await verify(mismatched), { ok: false, reason: "claims" })
	}
})

void test("an unsigned header and a partial verifier cannot authorize an equality condition", async () => {
	for (const events of /** @type {EventsOverrides[]} */ ([
		{ require_equal: [["{header.x-project}", "{body.projectId}"]] },
		{ require_equal: [["{body.projectId}", "project_one"]] },
		{ verify: { type: "token", header: "x-project" } },
	])) {
		assert.deepEqual(await verify(payload, definition(events)), {
			ok: false,
			reason: "unknown_source",
		})
	}
})

void test("explicit signed integer metadata accepts only safe, positive JSON numbers", async () => {
	const fields = { event_account: "{body.workspace}", event_id: "{body.sequence}" }
	const numeric = definition({
		...fields,
		field_formats: { account: "positive_integer", id: "positive_integer" },
	})
	const accepted = await verify(
		{ ...payload, workspace: 42, sequence: Number.MAX_SAFE_INTEGER },
		numeric,
	)
	assert.equal(accepted.ok, true)
	assert.equal(accepted.account, "42")
	assert.equal(accepted.id, String(Number.MAX_SAFE_INTEGER))
	for (const invalid of ["42", 0, -42, 1.5, Number.MAX_SAFE_INTEGER + 1, null, undefined]) {
		const result = await verify({ ...payload, workspace: invalid, sequence: invalid }, numeric)
		assert.equal(result.ok, true)
		assert.equal(result.account, null)
		assert.equal(result.id, null)
	}
	const unformatted = await verify({ ...payload, workspace: 42 }, definition(fields))
	assert.ok(unformatted.ok)
	assert.equal(unformatted.account, null)
})

void test("integer metadata must be one fully signed JSON field", async () => {
	for (const fields of /** @type {EventsOverrides[]} */ ([
		{ event_account: "{header.x-project}" },
		{ event_account: "workspace-{body.workspace}" },
		{ event_account: "{BODY.workspace}" },
		{ event_account: "{body.workspace}", body_formats: ["json", "form"] },
		{ event_account: "{body.workspace}", verify: { type: "token", header: "x-project" } },
		{
			event_account: "{body.workspace}",
			more_verify: [
				{
					type: "hmac_sha256",
					encoding: "hex",
					header: "x-hook-signature",
					header_format: "{signature}",
					signed_content: "{body.id}",
				},
			],
		},
	])) {
		/** @type {Array<import("@checkfu/integrations/webhooks").WebhookFieldFormat>} */
		const formats = ["positive_integer", "positive_int64", "positive_int64_or_string"]
		for (const format of formats) {
			const source = definition({
				require_equal: undefined,
				field_formats: { account: format },
				...fields,
			})
			assert.deepEqual(await verify({ ...payload, workspace: 42 }, source), {
				ok: false,
				reason: "unknown_source",
			})
		}
	}
})

void test("signed 64-bit identifiers preserve adjacent values above the safe integer limit", async () => {
	const numeric = definition({
		event_account: "{body.data.ownerId}",
		event_id: "{body.sequence}",
		field_formats: { account: "positive_int64", id: "positive_int64" },
	})
	const raw = (account, id) =>
		`{"id":"event_one","type":"message.received","projectId":"project_one","data":{"projectId":"project_one","ownerId":${account}},"sequence":${id}}`
	const lower = "9223372036854775806"
	const upper = "9223372036854775807"
	const accepted = await verifyRaw(raw(lower, upper), numeric)
	assert.equal(accepted.ok, true)
	assert.equal(accepted.account, lower)
	assert.equal(accepted.id, upper)
	assert.equal(typeof (/** @type {any} */ (accepted.payload).data.ownerId), "number")
	for (const invalid of ['"42"', "-1", "0", "1.5", "1e3", "9223372036854775808", "null"]) {
		const result = await verifyRaw(raw(invalid, invalid), numeric)
		assert.equal(result.ok, true)
		assert.equal(result.account, null, invalid)
		assert.equal(result.id, null, invalid)
	}
})

void test("signed mixed-width identifiers accept exact positive numbers and canonical decimal strings", async () => {
	const source = definition({
		event_account: "{body.data.ownerId}",
		field_formats: { account: "positive_int64_or_string" },
	})
	const raw = (account) =>
		`{"id":"event_one","type":"message.received","projectId":"project_one","data":{"projectId":"project_one","ownerId":${account}}}`
	for (const digits of ["42", "9223372036854775806", "9223372036854775807"]) {
		for (const input of [digits, JSON.stringify(digits)]) {
			const result = await verifyRaw(raw(input), source)
			assert.equal(result.ok, true)
			assert.equal(result.account, digits)
		}
	}
	for (const invalid of [
		'"042"',
		'"0"',
		'"-42"',
		'"4e1"',
		'" 42"',
		'"42.0"',
		'"9223372036854775808"',
		"0",
		"-42",
		"4e1",
		"42.0",
		"9223372036854775808",
		"null",
	]) {
		const result = await verifyRaw(raw(invalid), source)
		assert.equal(result.ok, true)
		assert.equal(result.account, null, invalid)
	}
})

void test("signed batch items each normalize their own numeric account", async () => {
	const numericBatch = definition({
		batch: "body.events",
		event_type: "{event.kind}",
		event_id: "{event.id}",
		event_account: "{event.workspace}",
		field_formats: { account: "positive_integer" },
	})
	const result = await verify(
		{
			...payload,
			events: [
				{ kind: "first", id: "one", workspace: 42 },
				{ kind: "second", id: "two", workspace: "42" },
			],
		},
		numericBatch,
	)
	assert.equal(result.ok, true)
	assert.deepEqual(
		/** @type {VerifiedWebhook} */ (result).events.map(({ account }) => account),
		["42", null],
	)
})

void test("signed batch items read each wide integer under its own event", async () => {
	const numeric = definition({
		batch: "body.events",
		event_type: "{event.type}",
		event_id: "{event.id}",
		event_account: "{event.tenantId}",
		field_formats: { account: "positive_int64" },
	})
	const raw =
		'{"id":"event_one","projectId":"project_one","data":{"projectId":"project_one"},' +
		'"events":[{"id":"one","type":"first","tenantId":9223372036854775806},' +
		'{"id":"two","type":"second","tenantId":9223372036854775807}]}'
	const result = await verifyRaw(raw, numeric)
	assert.equal(result.ok, true)
	assert.deepEqual(
		/** @type {VerifiedWebhook} */ (result).events.map(({ account }) => account),
		["9223372036854775806", "9223372036854775807"],
	)

	numeric.reference.surfaces.events.event_account = "{EVENT.tenantId}"
	assert.deepEqual(await verifyRaw(raw, numeric), { ok: false, reason: "unknown_source" })
})

void test("a signed event falls back only to another signed field", async () => {
	const withFallback = definition({ event_type_fallback: "{body.action}" })
	const alternative = { ...payload, type: undefined, action: "membership_created" }
	const selected = await verify(alternative, withFallback)
	assert.equal(selected.ok, true)
	assert.equal(selected.event, "membership_created")
	const typed = await verify({ ...alternative, type: "push" }, withFallback)
	assert.ok(typed.ok)
	assert.equal(typed.event, "push")
	const untyped = await verify({ ...alternative, action: undefined }, withFallback)
	assert.ok(untyped.ok)
	assert.equal(untyped.event, null)

	const refused = { ok: false, reason: "unknown_source" }
	assert.deepEqual(
		await verify(alternative, definition({ event_type_fallback: "{header.x-project}" })),
		refused,
	)
	assert.deepEqual(
		await verify(
			alternative,
			definition({
				event_type: "{header.x-project}",
				event_type_fallback: "{body.action}",
			}),
		),
		refused,
	)
})
