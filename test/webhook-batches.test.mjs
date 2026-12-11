import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import line from "@checkfu/integrations/services/line"
import { manualWebhookSetup } from "@checkfu/integrations/webhook-setup"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const [example] = line.reference.surfaces.events.examples
const { secret } = example
const signature = example.headers["x-line-signature"]
const body = Buffer.from(example.body)
const { destination } = JSON.parse(example.body)
/** @param {unknown} result */
const verifiedBatch = (result) =>
	/** @type {import("@checkfu/integrations/webhooks").VerifiedWebhook} */ (result)
const rawRequest = (body, signature) => ({
	body,
	headers: new Headers({ "x-line-signature": signature }),
})
const signedRequest = (value) => {
	const body = Buffer.from(JSON.stringify(value))
	return rawRequest(body, createHmac("sha256", secret).update(body).digest("base64"))
}

/**
 * @param {Partial<import("@checkfu/integrations/validate").EventsSurface>} [overrides]
 * @returns {import("@checkfu/integrations/validate").ServiceDefinition}
 */
function definition(overrides = {}) {
	const events = line.reference.surfaces.events
	return {
		...line,
		surfaces: { webhook: { setup: "import" } },
		reference: {
			...line.reference,
			surfaces: { events: { ...events, event_account: "{body.destination}", ...overrides } },
		},
	}
}

void test("the published empty batch authenticates without producing an event", async () => {
	const source = definition()
	assert.deepEqual(await verifyWebhook(source, rawRequest(body, signature), secret), {
		ok: true,
		proof: "signature",
		event: null,
		id: null,
		account: destination,
		claimed: { event: null, id: null },
		payload: { destination, events: [] },
		events: [],
	})
	assert.deepEqual(
		await verifyWebhook("line", rawRequest(body, signature), secret),
		await verifyWebhook(source, rawRequest(body, signature), secret),
	)
	assert.equal(manualWebhookSetup("line")?.requiresAccount, true)
	const modified = Buffer.concat([body, Buffer.from("\n")])
	assert.deepEqual(await verifyWebhook(source, rawRequest(modified, signature), secret), {
		ok: false,
		reason: "signature",
	})
})

void test("direct and nested array selectors resolve authenticated items in delivery order", async () => {
	const first = { type: "message", webhookEventId: "event-a" }
	const second = { type: "follow", webhookEventId: "event-b" }
	const events = [
		{ event: "message", id: "event-a", account: destination, payload: first },
		{ event: "follow", id: "event-b", account: destination, payload: second },
	]

	const flat = verifiedBatch(
		await verifyWebhook(
			definition(),
			signedRequest({ destination, events: [first, second] }),
			secret,
		),
	)
	assert.equal(flat.ok, true)
	assert.equal(flat.event, null)
	assert.equal(flat.id, null)
	assert.deepEqual(flat.events, events)

	const payload = {
		destination,
		entry: [{ changes: [first] }, { changes: [] }, { changes: [second] }],
	}
	const nested = verifiedBatch(
		await verifyWebhook(
			definition({ batch: "body.entry.*.changes" }),
			signedRequest(payload),
			secret,
		),
	)
	assert.equal(nested.ok, true)
	assert.deepEqual(nested.events, events)

	const root = verifiedBatch(
		await verifyWebhook(
			definition({ batch: "body", event_account: undefined }),
			signedRequest([first, second]),
			secret,
		),
	)
	assert.equal(root.ok, true)
	assert.deepEqual(
		root.events,
		events.map((event) => ({ ...event, account: null })),
	)

	const headerClaim = signedRequest({ destination, events: [first] })
	headerClaim.headers.set("x-event-id", "unsigned-id")
	const claimed = verifiedBatch(
		await verifyWebhook(definition({ event_id: "{header.x-event-id}" }), headerClaim, secret),
	)
	assert.equal(claimed.ok, true)
	assert.equal(claimed.claimed.id, "unsigned-id")
	assert.equal(claimed.events[0].id, null)
})

void test("a signed body timestamp cannot be skipped by sending a root array", async () => {
	const nowMs = Date.parse("2026-12-07T07:00:00Z")
	const timing = { nowMs, timestampToleranceSeconds: 60 }
	/** @type {import("@checkfu/integrations/validate").EventVerifier} */
	const timed = {
		...line.reference.surfaces.events.verify,
		timestamp: { value: "{body.sentAt}", unit: "ms", tolerance_seconds: "host" },
	}
	const item = { type: "message", webhookEventId: "event-a", sentAt: nowMs }
	const root = definition({ batch: "body", event_account: undefined, verify: timed })
	assert.deepEqual(await verifyWebhook(root, signedRequest([item]), secret, timing), {
		ok: false,
		reason: "unknown_source",
	})

	const wrapped = definition({ verify: timed })
	const request = signedRequest({ destination, events: [item], sentAt: nowMs })
	assert.equal((await verifyWebhook(wrapped, request, secret, timing)).ok, true)
	assert.deepEqual(
		await verifyWebhook(wrapped, request, secret, { ...timing, nowMs: nowMs + 61_000 }),
		{ ok: false, reason: "timestamp" },
	)
})

void test("batch verification rejects malformed items and plans without a raw-body proof", async () => {
	const invalidPayloads = [
		{ destination },
		{ destination, events: { type: "message" } },
		{ destination, events: [{ type: "message" }, 1] },
	]
	for (const payload of invalidPayloads) {
		assert.deepEqual(await verifyWebhook(definition(), signedRequest(payload), secret), {
			ok: false,
			reason: "malformed",
		})
	}
	const nested = definition({ batch: "body.entry.*.changes" })
	assert.deepEqual(
		await verifyWebhook(nested, signedRequest({ entry: [{ changes: [] }, {}] }), secret),
		{ ok: false, reason: "malformed" },
	)

	/** @type {Array<Partial<import("@checkfu/integrations/validate").EventsSurface>>} */
	const unsupportedPlans = [
		{ batch: undefined },
		{ batch: "header.x-line-signature" },
		{ batch: "body.entry.*.*.changes" },
		{ event_id: "{body.deliveryId}" },
		{ verify: { type: "token", header: "x-token" } },
		{ body_formats: ["form"] },
	]
	for (const plan of unsupportedPlans) {
		assert.deepEqual(await verifyWebhook(definition(plan), rawRequest(body, signature), secret), {
			ok: false,
			reason: "unknown_source",
		})
	}
})
