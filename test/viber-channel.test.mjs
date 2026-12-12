import assert from "node:assert/strict"
import { test } from "node:test"
import { signedRequest } from "@checkfu/integrations/testing"
import viber from "@checkfu/integrations/services/viber"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import { defineService } from "@checkfu/integrations/validate"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

// Key, value and X-Viber-Content-Signature are Viber's published example. The page shows the
// value on separate lines; the signature matches it with CRLF line endings.
// https://developers.viber.com/docs/api/rest-bot-api/#callbacks
const source = "viber"
const token = "4453b6ac12345678-e02c5f12174805f9-daec9cbb5448c51f"
const published = {
	body: Buffer.from(
		'{  \r\n   "event":"delivered",\r\n   "timestamp":1457764197627,\r\n   "message_token":491266184665523145,\r\n   "user_id":"01234567890A="\r\n}',
	),
	headers: new Headers({
		"X-Viber-Content-Signature": "b8046cb85baaa7909d211779da609db0bd4e3c3cf63620a66a80b3e0a4228357",
	}),
}
// https://developers.viber.com/docs/api/rest-bot-api/#receive-message-from-user
const received =
	'{"event":"message","timestamp":1457764197627,"message_token":4912661846655238145,"sender":{"id":"01234567890A=","name":"John McClane","avatar":"https://avatar.example.com","country":"UK","language":"en","api_version":1},"message":{"type":"text","text":"a message to the service","tracking_data":"tracking data"}}'

void test("Viber's published callback signature verifies and keeps the 64-bit token exact", async () => {
	const verified = await verifyWebhook(source, published, token)
	assert.equal(verified.ok, true)
	assert.equal(verified.proof, "signature")
	assert.equal(verified.event, "delivered")
	assert.equal(verified.id, "491266184665523145")
	assert.deepEqual(await receiveChannelDeliveries(source, published, token), [
		{ proof: "signature", messages: [] },
	])
	assert.equal((await verifyWebhook(source, published, `${token}0`)).ok, false)
	const changed = {
		...published,
		body: Buffer.from(published.body.toString().replace("7627", "7628")),
	}
	assert.equal((await verifyWebhook(source, changed, token)).ok, false)
})

void test("a signed text message takes its id from the verified delivery id", async () => {
	assert.notEqual(String(JSON.parse(received).message_token), "4912661846655238145")
	const request = await signedRequest(source, received, token)
	assert.deepEqual(await receiveChannelDeliveries(source, request, token), [
		{
			proof: "signature",
			messages: [
				{
					kind: "direct",
					space: "01234567890A=",
					thread: null,
					id: "4912661846655238145",
					sender: "01234567890A=",
					text: "a message to the service",
				},
			],
		},
	])
	assert.equal(await receiveChannelDeliveries(source, request, "another-token"), null)
	assert.equal(
		await receiveChannelDeliveries(source, { body: request.body, headers: new Headers() }, token),
		null,
	)
	const picture = received.replace('"type":"text"', '"type":"picture"')
	assert.deepEqual(
		await receiveChannelDeliveries(source, await signedRequest(source, picture, token), token),
		[{ proof: "signature", messages: [] }],
	)
	const untyped = received.replace('"message_token":4912661846655238145,', "")
	assert.equal(
		(
			await receiveChannelDeliveries(source, await signedRequest(source, untyped, token), token)
		)?.[0]?.messages.length ?? 0,
		0,
	)
})

void test("a reply sends text to the user with the sender name setting Viber requires", async () => {
	const address = { space: "01234567890A=", thread: null }
	const settings = { sender_name: "John McClane" }
	const { credential, request } = channelReplyRequest(source, address, "Hello world!", undefined, {
		settings,
	})
	assert.equal(credential, "bot_token")
	assert.equal(request.method, "POST")
	assert.equal(request.url, "https://chatapi.viber.com/pa/send_message")
	assert.equal(request.headers.has("x-viber-auth-token"), false)
	// https://developers.viber.com/docs/api/rest-bot-api/#text-message
	assert.deepEqual(await request.json(), {
		receiver: "01234567890A=",
		sender: { name: "John McClane" },
		type: "text",
		text: "Hello world!",
	})
	assert.throws(() => channelReplyRequest(source, address, "Hello"), /Missing setting: sender_name/)
	assert.throws(
		() =>
			channelReplyRequest(source, address, "Hello", undefined, {
				settings: { sender_name: "x".repeat(29) },
			}),
		/Invalid setting: sender_name/,
	)
	assert.throws(
		() => channelReplyRequest(source, address, "x".repeat(7001), undefined, { settings }),
		/Invalid channel reply/,
	)
	const sent =
		'{"status":0,"status_message":"ok","message_token":5741311803571721087,"chat_hostname":"SN-CHAT-05_","billing_status":1}'
	assert.deepEqual(await readChannelReply(source, new Response(sent)), { ok: true, id: null })
	assert.deepEqual(
		await readChannelReply(
			source,
			Response.json({ status: 2, status_message: "invalidAuthToken" }),
		),
		{ ok: false, id: null },
	)
})

void test("a definition is refused when the delivery id or a setting is used where it is not available", () => {
	/** @type {ReadonlyArray<{ change: (channel: any, events: any) => unknown, expected: RegExp }>} */
	const cases = [
		{
			change: (channel) => (channel.messages[0].id = "viber:{delivery.id}"),
			expected: /messages\.0\.id/,
		},
		{
			change: (channel) => (channel.messages[0].id = "{delivery.account}"),
			expected: /messages\.0\.id/,
		},
		{
			change: (channel) => (channel.messages[0].space = "{delivery.id}"),
			expected: /messages\.0\.space/,
		},
		{
			change: (channel) => (channel.reply.body.sender.name = "{settings.unknown}"),
			expected: /undeclared setting/,
		},
		{ change: (_channel, events) => delete events.event_id, expected: /messages\.0\.id/ },
	]
	for (const { change, expected } of cases) {
		const changed = /** @type {any} */ (structuredClone(viber))
		changed.id = "private-viber"
		delete changed.reference.surfaces.events.field_formats
		change(changed.reference.surfaces.channel, changed.reference.surfaces.events)
		assert.throws(() => defineService(changed), expected)
	}
})
