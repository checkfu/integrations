import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { verifyMcpEventCallback } from "@checkfu/integrations/mcp-events"

const key = Buffer.alloc(32, 1)
const nextKey = Buffer.alloc(32, 2)
const secret = (bytes) => "whsec_" + bytes.toString("base64")
const nowMs = Date.parse("2026-10-11T00:00:00Z")
const subscriptionId = "sub_fixture"
const signed = (payload, { id = "evt_fixture", timestamp = nowMs, keys = [key] } = {}) => {
	const body = Buffer.from(JSON.stringify(payload) + "\n")
	const headers = new Headers({
		"webhook-id": id,
		"webhook-timestamp": String(timestamp / 1000),
		"webhook-signature": keys
			.map((value) => new Webhook(value, { format: "raw" }).sign(id, new Date(timestamp), body))
			.join(" "),
		"x-mcp-subscription-id": subscriptionId,
	})
	return { method: "POST", headers, body }
}
const binding = { nowMs, expectedEvent: "message.received", expectedSubscriptionId: subscriptionId }
const event = {
	eventId: "evt_fixture",
	name: "message.received",
	timestamp: "2026-10-10T23:56:10Z",
	data: { label: "café" },
	cursor: null,
}

void test("answers a signed verification challenge from the body and refuses unsigned or ambiguous controls", async () => {
	// https://developers.openai.com/plugins/build/mcp-events#verify-the-callback
	// https://docs.agentmail.to/integrations/mcp-events
	const challenge = signed(
		{ type: "verification", challenge: "signed-random-value" },
		{ id: "msg_verify" },
	)
	challenge.headers.set("webhook-challenge", "untrusted-header-value")
	const result = await verifyMcpEventCallback(challenge, secret(key), {
		...binding,
		expectedSubscriptionId: undefined,
	})
	assert.deepEqual(result, {
		ok: true,
		kind: "challenge",
		id: "msg_verify",
		challenge: "signed-random-value",
	})
	const stripped = { ...challenge, headers: new Headers(challenge.headers) }
	stripped.headers.delete("webhook-signature")
	assert.deepEqual(await verifyMcpEventCallback(stripped, secret(key), binding), {
		ok: false,
		reason: "signature",
	})
	assert.deepEqual(
		await verifyMcpEventCallback(
			signed({ ...event, type: "verification", challenge: "signed" }),
			secret(key),
			binding,
		),
		{ ok: false, reason: "invalid_callback" },
	)
	assert.deepEqual(await verifyMcpEventCallback(signed({ type: "gap" }), secret(key), binding), {
		ok: false,
		reason: "invalid_callback",
	})
})

void test("authenticates rotated keys and retry-stable IDs while requiring the stored binding", async () => {
	const expected = {
		ok: true,
		kind: "event",
		id: event.eventId,
		name: event.name,
		timestamp: event.timestamp,
		data: event.data,
	}
	const first = signed(event)
	assert.deepEqual(await verifyMcpEventCallback(first, secret(key), binding), expected)
	const later = signed(event, { timestamp: nowMs + 1000, keys: [key, nextKey] })
	assert.deepEqual(
		await verifyMcpEventCallback(later, [secret(nextKey), secret(key)], {
			...binding,
			nowMs: nowMs + 1000,
		}),
		expected,
	)
	assert.deepEqual(
		await verifyMcpEventCallback(first, secret(key), {
			...binding,
			expectedSubscriptionId: undefined,
		}),
		{ ok: false, reason: "subscription_mismatch" },
	)
	first.headers.set("x-mcp-subscription-id", "sub_foreign")
	assert.deepEqual(await verifyMcpEventCallback(first, secret(key), binding), {
		ok: false,
		reason: "subscription_mismatch",
	})
	assert.deepEqual(await verifyMcpEventCallback(signed(event), secret(nextKey), binding), {
		ok: false,
		reason: "signature",
	})
	assert.deepEqual(
		await verifyMcpEventCallback(signed(event), secret(key), {
			...binding,
			nowMs: nowMs + 301_000,
		}),
		{ ok: false, reason: "signature" },
	)
})

void test("refuses changes to exact signed bytes, conflicting event IDs, wrong event and replay", async () => {
	const request = signed(event)
	assert.deepEqual(
		await verifyMcpEventCallback(
			{ ...request, body: request.body.subarray(0, -1) },
			secret(key),
			binding,
		),
		{ ok: false, reason: "signature" },
	)
	for (const payload of [
		{ ...event, eventId: "evt_other" },
		{ ...event, name: "message.sent" },
		{ ...event, data: [] },
		{ ...event, timestamp: "today" },
	]) {
		assert.deepEqual(await verifyMcpEventCallback(signed(payload), secret(key), binding), {
			ok: false,
			reason: "invalid_callback",
		})
	}
	assert.deepEqual(
		await verifyMcpEventCallback(signed({ ...event, cursor: "replay" }), secret(key), binding),
		{ ok: false, reason: "unsupported_replay" },
	)
	assert.deepEqual(
		await verifyMcpEventCallback({ ...request, method: "GET" }, secret(key), binding),
		{ ok: false, reason: "invalid_callback" },
	)
	assert.deepEqual(
		await verifyMcpEventCallback(
			{ ...request, body: new Uint8Array(256 * 1024 + 1) },
			secret(key),
			binding,
		),
		{ ok: false, reason: "invalid_callback" },
	)
})
