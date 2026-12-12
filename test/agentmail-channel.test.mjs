import assert from "node:assert/strict"
import { test } from "node:test"
import { signedRequest } from "@checkfu/integrations/testing"
import agentmail from "@checkfu/integrations/services/agentmail"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import { defineService } from "@checkfu/integrations/validate"

// Identifier shapes come from AgentMail's message.received example. The sender field is named
// `from` by the event reference and the OpenAPI document. Signatures here are computed.
// https://docs.agentmail.to/webhooks-overview
// https://docs.agentmail.to/api-reference/webhooks/events/message-received.md
const source = "agentmail"
const secret = `whsec_${Buffer.from("agentmail-fixture-signing-key").toString("base64")}`
const inbox = "agent@domain.com"
const thread = "thd_ghi789"
const message = "<jkl012@agentmail.to>"
const event = (fields = {}, type = "message.received") =>
	JSON.stringify({
		type: "event",
		event_type: type,
		event_id: "c4ca4238a0b923820dcc509a6f75849b",
		message: {
			inbox_id: inbox,
			thread_id: thread,
			message_id: message,
			labels: ["received"],
			timestamp: "2023-10-27T10:00:00Z",
			from: "Sender <sender@example.com>",
			to: ["recipient@example.com"],
			subject: "Email Subject",
			text: "The full text body of the email.",
			in_reply_to: "<parent456@agentmail.to>",
			references: ["<ref001@agentmail.to>", "<ref002@agentmail.to>"],
			...fields,
		},
	})

void test("a signed received email maps to its thread, with the message as the reply target", async () => {
	const request = await signedRequest(source, event(), secret)
	assert.deepEqual(await receiveChannelDeliveries(source, request, secret), [
		{
			proof: "signature",
			account: inbox,
			messages: [
				{
					kind: "direct",
					space: thread,
					thread: message,
					id: message,
					sender: "Sender <sender@example.com>",
					text: "The full text body of the email.",
				},
			],
		},
	])
	const changed = {
		...request,
		body: Buffer.from(Buffer.from(request.body).toString().replace("full text", "fake text")),
	}
	assert.equal(await receiveChannelDeliveries(source, changed, secret), null)
	assert.equal(
		await receiveChannelDeliveries(
			source,
			request,
			`whsec_${Buffer.from("another-signing-key").toString("base64")}`,
		),
		null,
	)
})

void test("other events, a body left out above the inline limit and the overview's from_ spelling yield no message", async () => {
	for (const body of [
		event({}, "message.received.spam"),
		event({}, "message.sent"),
		event({ text: undefined, body_url: "https://example.com/body" }),
		event({ from: undefined, from_: ["sender@example.com"] }),
	]) {
		const request = await signedRequest(source, body, secret)
		assert.deepEqual(await receiveChannelDeliveries(source, request, secret), [
			{ proof: "signature", account: inbox, messages: [] },
		])
	}
})

void test("a reply addresses the inbox and the message as encoded path segments", async () => {
	const address = { space: thread, thread: message, route: inbox }
	const { credential, request } = channelReplyRequest(source, address, "Thanks, received.")
	assert.equal(credential, "api_key")
	assert.equal(request.method, "POST")
	assert.equal(
		request.url,
		"https://api.agentmail.to/v0/inboxes/agent%40domain.com/messages/%3Cjkl012%40agentmail.to%3E/reply",
	)
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(await request.json(), { text: "Thanks, received." })
	const european = channelReplyRequest(source, address, "Hello", undefined, {
		settings: { region: "eu" },
	}).request
	assert.equal(new URL(european.url).host, "api.agentmail.eu")
	// https://docs.agentmail.to/api-reference/inboxes/messages/reply.md
	assert.deepEqual(
		await readChannelReply(
			source,
			Response.json({ message_id: "<reply@agentmail.to>", thread_id: thread }),
		),
		{ ok: true, id: "<reply@agentmail.to>" },
	)
})

void test("an encoded path segment cannot add a separator, a query, a fragment or a dot-segment", () => {
	const prefix = "https://api.agentmail.to/v0/inboxes/agent%40domain.com/messages/"
	const reply = (value, route = inbox) =>
		channelReplyRequest(source, { space: thread, thread: value, route }, "Hello").request.url
	for (const [value, segment] of [
		["a/b", "a%2Fb"],
		["../../webhooks", "..%2F..%2Fwebhooks"],
		["%2f", "%252f"],
		["%2e%2e", "%252e%252e"],
		["a?b=c#d", "a%3Fb%3Dc%23d"],
		[String.raw`a\b`, "a%5Cb"],
		["<CA+x=y@mail.example.com>", "%3CCA%2Bx%3Dy%40mail.example.com%3E"],
		["日本語 ✓", "%E6%97%A5%E6%9C%AC%E8%AA%9E%20%E2%9C%93"],
		["...", "..."],
	]) {
		const url = reply(value)
		assert.equal(url, `${prefix}${segment}/reply`, value)
		assert.equal(new URL(url).pathname.split("/").length, 7, value)
		assert.equal(new URL(url).search + new URL(url).hash, "", value)
	}
	for (const value of ["", ".", "..", "a\nb", "a\u0000b", "\uD800", "x".repeat(257), null]) {
		assert.throws(() => reply(value), /Invalid channel/, String(value))
	}
	for (const route of ["", ".", "..", "a\tb", null]) {
		assert.throws(() => reply(message, route), /Invalid channel route/, String(route))
	}
})

void test("a definition that does not opt in keeps the strict segment rule, also for a thread segment", () => {
	const strict = /** @type {any} */ (structuredClone(agentmail))
	strict.id = "private-mail"
	delete strict.reference.surfaces.channel.reply.encoded_path
	const definition = defineService(strict)
	const reply = (route, value) =>
		channelReplyRequest(definition, { space: thread, thread: value, route }, "Hello").request.url
	assert.equal(
		reply("inbox_1", "message-1.a"),
		"https://api.agentmail.to/v0/inboxes/inbox_1/messages/message-1.a/reply",
	)
	for (const value of ["a/b", "..", "%2f", "a@b", "日本語", "", null]) {
		assert.throws(() => reply("inbox_1", value), /Invalid channel thread/, String(value))
		assert.throws(() => reply(value, "message-1"), /Invalid channel route/, String(value))
	}
})

void test("a definition is refused for a partial path placeholder or an encoded_path other than true", () => {
	for (const change of [
		(reply) => (reply.request = "POST /inboxes/{address.route}/messages/m-{address.thread}/reply"),
		(reply) => (reply.request = "POST /inboxes/{address.route}/messages/{text}/reply"),
		(reply) => (reply.encoded_path = false),
		(reply) => (reply.encoded_path = "yes"),
	]) {
		const changed = /** @type {any} */ (structuredClone(agentmail))
		changed.id = "private-mail"
		change(changed.reference.surfaces.channel.reply)
		assert.throws(() => defineService(changed), /reply\.(request|encoded_path)/)
	}
})
