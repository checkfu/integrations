import assert from "node:assert/strict"
import { test } from "node:test"
import {
	readMcpEventCapabilities,
	readMcpEventList,
	readMcpEventLease,
	readMcpEventRemoval,
} from "@checkfu/integrations/mcp-events"

const before = Date.parse("2026-10-11T00:00:00Z")
const envelope = (result, id = 1) => ({ jsonrpc: "2.0", id, result })
const complete = {
	resultType: "complete",
	_meta: { "io.modelcontextprotocol/serverInfo": { name: "fixture" } },
}

// Modern relay receipt: https://github.com/agentmail-to/agentmail-mcp/blob/303fcd8550b621fe21badec2b660843e3f4add5e/tests/server-mcp-events.test.mjs
// Bare receipt shape: https://developers.openai.com/plugins/build/mcp-events
// Additional catalog shape: https://github.com/antiwork/gumroad/blob/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/events.rb
const variants = [
	{
		id: "sub_abc",
		refreshBefore: "2026-10-12T00:00:00.000Z",
		cursor: null,
		truncated: false,
		...complete,
	},
	{ id: "sub_123", refreshBefore: "2026-10-12T00:00:00Z", cursor: null, truncated: false },
]

void test("advertises MCP Events only through correlated discovery and explicit webhook delivery", () => {
	assert.deepEqual(
		readMcpEventCapabilities(envelope({ ...complete, capabilities: { events: {} } }), 1),
		{
			ok: true,
			advertised: true,
		},
	)
	assert.deepEqual(readMcpEventCapabilities(envelope({ capabilities: { tools: {} } }), 1), {
		ok: true,
		advertised: false,
	})
	assert.deepEqual(readMcpEventCapabilities(envelope({ capabilities: { events: true } }), 1), {
		ok: false,
		reason: "invalid_receipt",
	})
	const delivery = {
		events: [
			{ name: "message.received", delivery: ["webhook"] },
			{ name: "sale.created", delivery: ["webhook"] },
			{ name: "different.event", delivery: ["sse"] },
		],
	}
	assert.deepEqual(readMcpEventList(envelope(delivery), 1), {
		ok: true,
		webhookEvents: ["message.received", "sale.created"],
	})
	assert.deepEqual(readMcpEventList(envelope(delivery, 2), 1), {
		ok: false,
		reason: "invalid_receipt",
	})
	const oversized = Array.from({ length: 257 }, (_, i) => ({
		name: `count.${i}`,
		delivery: ["webhook"],
	}))
	assert.deepEqual(readMcpEventList(envelope({ events: oversized }), 1), {
		ok: false,
		reason: "invalid_receipt",
	})
	assert.deepEqual(
		readMcpEventList(envelope({ events: [...delivery.events, delivery.events[0]] }), 1),
		{
			ok: false,
			reason: "invalid_receipt",
		},
	)
})

void test("list pagination preserves a bounded opaque cursor without treating it as a delivery cursor", () => {
	// https://github.com/modelcontextprotocol/ext-events/blob/main/docs/design-sketch-proposal.md
	const cursor = " next/+%25?= token "
	const events = [{ name: "message.received", delivery: ["webhook"] }]
	assert.deepEqual(readMcpEventList(envelope({ events, nextCursor: cursor }), 1), {
		ok: true,
		webhookEvents: ["message.received"],
		nextCursor: cursor,
	})
	const max = "x".repeat(2048)
	assert.deepEqual(readMcpEventList(envelope({ events: [], nextCursor: max }), 1), {
		ok: true,
		webhookEvents: [],
		nextCursor: max,
	})
	for (const nextCursor of [null, false, [], "", "bad\npage", max + "x"]) {
		assert.deepEqual(readMcpEventList(envelope({ events, nextCursor }), 1), {
			ok: false,
			reason: "invalid_receipt",
		})
	}
})

void test("a lease confirms its identity, future refresh deadline and lack of replay", () => {
	for (const result of variants) {
		const read = (receipt, expectedId) =>
			readMcpEventLease(envelope(receipt), 1, { nowMs: before, expectedId })
		assert.deepEqual(read(result, result.id), {
			ok: true,
			id: result.id,
			refreshBefore: "2026-10-12T00:00:00.000Z",
			replay: "unsupported",
		})
		assert.deepEqual(read(result, "other-subscription"), {
			ok: false,
			reason: "subscription_mismatch",
		})
		assert.deepEqual(read({ ...result, cursor: "opaque", truncated: false }), {
			ok: false,
			reason: "unsupported_replay",
		})
		assert.deepEqual(read({ ...result, cursor: null, truncated: true }), {
			ok: false,
			reason: "unsupported_replay",
		})
		for (const invalid of [
			"2026-09-12T00:00:00Z",
			"2026-11-31T00:00:00Z",
			"2026-10-12T24:00:00Z",
			"2026-10-12",
			"tomorrow",
		]) {
			assert.deepEqual(read({ ...result, refreshBefore: invalid }), {
				ok: false,
				reason: "invalid_receipt",
			})
		}
		assert.deepEqual(read({ ...result, resultType: "pending" }), {
			ok: false,
			reason: "invalid_receipt",
		})
	}
})

void test("removal requires a correlated empty acknowledgement and redacts upstream errors", () => {
	assert.deepEqual(readMcpEventRemoval(envelope(complete), 1), { ok: true })
	assert.deepEqual(readMcpEventRemoval(envelope({}), 1), { ok: true })
	assert.deepEqual(readMcpEventRemoval(envelope({ removed: false }), 1), {
		ok: false,
		reason: "invalid_receipt",
	})
	const error = { code: -32_015, message: "sensitive request details", data: { reason: "timeout" } }
	assert.deepEqual(readMcpEventRemoval({ jsonrpc: "2.0", id: 1, error }, 1), {
		ok: false,
		reason: "remote_error",
		code: -32_015,
	})
	assert.deepEqual(readMcpEventRemoval({ ...envelope({}), error }, 1), {
		ok: false,
		reason: "invalid_receipt",
	})
})
