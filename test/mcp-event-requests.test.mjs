import assert from "node:assert/strict"
import { test } from "node:test"
import {
	mcpEventDiscoveryRequest,
	mcpEventListRequest,
	mcpEventSubscribeRequest,
	mcpEventUnsubscribeRequest,
} from "@checkfu/integrations/mcp-events"

const secret = "whsec_" + Buffer.alloc(32, 7).toString("base64")
const callbackUrl = "https://receiver.example.test/callback_123"
const input = { name: "message.received", args: { inboxId: "agent@example.test" }, callbackUrl }
const rpc = (id, method, params) => ({ jsonrpc: "2.0", id, method, params })

void test("builds the documented webhook request tuple with a separate opaque catalog cursor", () => {
	// https://developers.openai.com/plugins/build/mcp-events
	// https://github.com/agentmail-to/agentmail-mcp/blob/303fcd8550b621fe21badec2b660843e3f4add5e/tests/server-mcp-events.test.mjs
	assert.deepEqual(mcpEventDiscoveryRequest("discover"), rpc("discover", "server/discover", {}))
	assert.deepEqual(mcpEventListRequest(1), rpc(1, "events/list", {}))
	const cursor = " page/+%25?= cursor "
	assert.deepEqual(mcpEventListRequest(2, cursor), rpc(2, "events/list", { cursor }))
	const subscription = mcpEventSubscribeRequest("add", { ...input, secret, ttlMs: 3_600_000 })
	assert.deepEqual(
		subscription,
		rpc("add", "events/subscribe", {
			name: input.name,
			arguments: input.args,
			delivery: { mode: "webhook", url: callbackUrl, secret },
			cursor: null,
			ttlMs: 3_600_000,
		}),
	)
	const renewed = mcpEventSubscribeRequest("renew", { ...input, secret })
	assert.deepEqual(renewed.params, {
		name: input.name,
		arguments: input.args,
		delivery: { mode: "webhook", url: callbackUrl, secret },
		cursor: null,
	})
	assert.deepEqual(
		mcpEventUnsubscribeRequest("remove", input),
		rpc("remove", "events/unsubscribe", {
			name: input.name,
			arguments: input.args,
			delivery: { mode: "webhook", url: callbackUrl },
		}),
	)
})

void test("fails closed on invalid request IDs, page tokens, lifetime or callback address", () => {
	for (const id of ["", "bad\nid", Number.NaN, 1.5]) {
		assert.throws(() => mcpEventDiscoveryRequest(id), /request ID/u)
	}
	for (const cursor of ["", "bad\npage", "x".repeat(2049)]) {
		assert.throws(() => mcpEventListRequest(1, cursor), /page cursor/u)
	}
	for (const url of [
		"http://receiver.example.test/cb",
		"https://name@receiver.example.test/cb",
		"https://receiver.example.test:443/cb",
		"https://receiver.example.test/cb#fragment",
		"https://127.0.0.1/cb",
		"https://[::1]/cb",
		"https://localhost/cb",
	]) {
		assert.throws(
			() => mcpEventUnsubscribeRequest(1, { ...input, callbackUrl: url }),
			/callback URL/u,
		)
	}
	for (const ttlMs of [0, -1, Infinity, 1.5]) {
		assert.throws(() => mcpEventSubscribeRequest(1, { ...input, secret, ttlMs }), /lifetime/u)
	}
	assert.throws(
		() => mcpEventSubscribeRequest(1, { ...input, secret: secret.slice(6) }),
		/signing secret/u,
	)
})

void test("snapshots bounded JSON arguments and rejects values JSON would silently rewrite", () => {
	const args = { filter: { inbox: ["primary", "archive"] } }
	const request = mcpEventUnsubscribeRequest(1, { ...input, args })
	args.filter.inbox.pop()
	assert.deepEqual(request.params.arguments, { filter: { inbox: ["primary", "archive"] } })
	const cyclic = { self: null }
	cyclic.self = cyclic
	/** @type {import("../dist/definition.js").JsonObject} */
	let deep = { value: 0 }
	for (let i = 0; i < 20; i++) {
		deep = { child: deep }
	}
	const oversized = "é".repeat(20_000)
	for (const malformed of [
		cyclic,
		deep,
		{ nullified: Infinity },
		{ dropped: undefined },
		{ ambiguous: new Date(0) },
		{ oversized },
		{ sparse: Array(3) },
	]) {
		assert.throws(
			() => mcpEventUnsubscribeRequest(1, { ...input, args: /** @type {any} */ (malformed) }),
			/arguments/u,
		)
	}
})
