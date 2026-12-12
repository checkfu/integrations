import assert from "node:assert/strict"
import { test } from "node:test"
import { signedRequest } from "@checkfu/integrations/testing"
import instagram from "@checkfu/integrations/services/instagram"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

// Payload keys follow the messaging notification and its ID table.
// https://developers.facebook.com/documentation/instagram-platform/webhooks/examples
// The vendor publishes the signing formula and no signed sample, so signatures here are computed.
// https://developers.facebook.com/documentation/instagram-platform/webhooks/setup#validate-payloads
const source = "instagram"
const secret = "fixture-instagram-app-key"
const account = "17841405309211844"
const person = "1254477777772919"
const received = {
	sender: { id: person },
	recipient: { id: account },
	timestamp: 1_796_688_000_000,
	message: { mid: "mid_fixture_message", text: "Is the sample in stock?" },
}
const envelope = (messaging) =>
	JSON.stringify({ object: "instagram", entry: [{ id: account, time: 1_796_688_000, messaging }] })

void test("the catalog example for a signed text message verifies with its recorded signature", async () => {
	const [example] = instagram.reference.surfaces.events.examples
	const request = { body: Buffer.from(example.body), headers: new Headers(example.headers) }
	const verified = await verifyWebhook(source, request, example.secret)
	assert.equal(verified.ok, true)
	assert.deepEqual(await receiveChannelDeliveries(source, request, example.secret), [
		{
			proof: "signature",
			account,
			messages: [
				{
					kind: "direct",
					space: person,
					thread: null,
					id: "mid_fixture_message",
					sender: person,
					text: "Is the sample in stock?",
				},
			],
		},
	])
})

void test("a signed envelope maps text from a person and drops echoes, deletions and other notifications", async () => {
	const body = envelope([
		received,
		{
			sender: { id: account },
			recipient: { id: person },
			timestamp: 1_796_688_000_001,
			message: { mid: "mid_fixture_echo", text: "Sent by the account", is_echo: true },
		},
		{ ...received, message: { mid: "mid_fixture_deleted", is_deleted: true } },
		{ ...received, message: { mid: "mid_fixture_media", is_unsupported: true } },
		{ sender: { id: person }, recipient: { id: account }, read: { mid: "mid_fixture_message" } },
	])
	const request = await signedRequest(source, body, secret)
	assert.deepEqual(await receiveChannelDeliveries(source, request, secret), [
		{
			proof: "signature",
			account,
			messages: [
				{
					kind: "direct",
					space: person,
					thread: null,
					id: "mid_fixture_message",
					sender: person,
					text: "Is the sample in stock?",
				},
			],
		},
		{ proof: "signature", account: person, messages: [] },
		{ proof: "signature", account, messages: [] },
		{ proof: "signature", account, messages: [] },
		{ proof: "signature", account, messages: [] },
	])
})

void test("a changed body, a changed secret and a missing signature are refused", async () => {
	const request = await signedRequest(source, envelope([received]), secret)
	const changed = {
		...request,
		body: Buffer.from(Buffer.from(request.body).toString().replace("in stock", "for free")),
	}
	assert.equal(await receiveChannelDeliveries(source, changed, secret), null)
	assert.equal(await receiveChannelDeliveries(source, request, "changed-app-key"), null)
	assert.equal(
		await receiveChannelDeliveries(source, { body: request.body, headers: new Headers() }, secret),
		null,
	)
})

void test("a reply posts text to the signed sender through the account that received the message", async () => {
	const address = { space: person, thread: null, route: account }
	const { credential, request } = channelReplyRequest(source, address, "Yes, two left.")
	assert.equal(credential, "access_token")
	assert.equal(request.method, "POST")
	assert.equal(request.url, `https://graph.instagram.com/v27.0/${account}/messages`)
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(await request.json(), {
		recipient: { id: person },
		message: { text: "Yes, two left." },
	})
	assert.throws(
		() => channelReplyRequest(source, { space: person, thread: null }, "Hello"),
		/Invalid channel route/,
	)
	assert.throws(
		() => channelReplyRequest(source, { ...address, route: "other/path" }, "Hello"),
		/Invalid channel route/,
	)
	// 333 UTF-16 code units stay within the documented 1000 UTF-8 bytes.
	assert.equal(Buffer.byteLength("€".repeat(333)) <= 1000, true)
	assert.doesNotThrow(() => channelReplyRequest(source, address, "€".repeat(333)))
	assert.throws(
		() => channelReplyRequest(source, address, "x".repeat(334)),
		/Invalid channel reply/,
	)
	// https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api
	assert.deepEqual(
		await readChannelReply(
			source,
			Response.json({ recipient_id: person, message_id: "mid_fixture_reply" }),
		),
		{ ok: true, id: "mid_fixture_reply" },
	)
	assert.deepEqual(await readChannelReply(source, Response.json({ recipient_id: person })), {
		ok: false,
		id: null,
	})
})
