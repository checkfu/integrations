import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { credentialSend } from "@checkfu/integrations/api"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannel,
} from "@checkfu/integrations/channel-messages"
import { allowedHosts, defineService, forms, fromForm } from "@checkfu/integrations/validate"

const input = {
	id: "private-channel",
	name: "Private channel",
	domain: "chat.example.test",
	verifier: "hmac_header",
	signature_header: "X-Chat-Signature",
	algorithm: "hmac_sha256",
	encoding: "hex",
	signature_prefix: "sha256=",
	event_path: "type",
	message_event: "message",
	message_id: "message.id",
	account: "workspace",
	space: "message.room",
	sender: "message.author",
	text: "message.text",
	thread: "message.thread",
	kind: "shared",
	reply_url: "https://reply.example.test/v1/messages",
	reply_space: "roomId",
	reply_text: "content",
	reply_thread: "threadId",
	reply_response_id: "data.id",
	max_reply_characters: "50",
}
const body = Buffer.from(
	JSON.stringify({
		type: "message",
		workspace: "ops",
		message: { id: "m1", room: "inbox", author: "a", text: "Hello", thread: "t1" },
	}),
)

void test("guided channels authenticate deliveries and prepare fixed-destination replies", async () => {
	const signing = "fixture-signing"
	const token = "fixture-reply-token"
	const source = fromForm("channel", { ...input, secret: signing, token })
	assert.equal(forms.channel.replyCredential.secret, true)
	assert.equal(forms.channel.verifiers.hmac_header.credential.secret, true)
	assert.equal(JSON.stringify(source).includes(signing), false)
	assert.equal(JSON.stringify(source).includes(token), false)
	assert.deepEqual(allowedHosts(source), [{ kind: "host", host: "reply.example.test" }])
	const signature = createHmac("sha256", signing).update(body).digest("hex")
	const headers = new Headers({ "X-Chat-Signature": "sha256=" + signature })
	assert.equal(await receiveChannel(source, { body, headers }, "other"), null)
	const delivery = await receiveChannel(source, { body, headers }, signing)
	assert.deepEqual(delivery, {
		proof: "signature",
		account: "ops",
		messages: [
			{ id: "m1", kind: "shared", space: "inbox", thread: "t1", sender: "a", text: "Hello" },
		],
	})
	const { request, credential } = channelReplyRequest(source, delivery.messages[0], "Hi")
	assert.equal(request.url, input.reply_url)
	assert.equal(request.method, "POST")
	assert.equal(request.redirect, "manual")
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(await request.json(), { roomId: "inbox", content: "Hi", threadId: "t1" })
	assert.deepEqual(credentialSend(source, credential), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(await readChannelReply(source, Response.json({ data: { id: "r1" } })), {
		ok: true,
		id: "r1",
	})
	assert.throws(
		() => channelReplyRequest(source, delivery.messages[0], "x".repeat(51)),
		/Invalid channel reply/u,
	)

	const keyed = fromForm("channel", { ...input, reply_idempotency_key: "required" })
	const address = delivery.messages[0]
	assert.throws(() => channelReplyRequest(keyed, address, "Hi"), /idempotency key/iu)
	const keyedReply = channelReplyRequest(keyed, address, "Hi", undefined, {
		idempotencyKey: "reply-fixture-1",
	})
	assert.equal(keyedReply.request.headers.get("idempotency-key"), "reply-fixture-1")
	assert.equal(keyedReply.request.url, input.reply_url)
})

void test("channel authoring rejects unavailable body values before a reply can omit them", async () => {
	const source = /** @type {any} */ (structuredClone(fromForm("channel", input)))
	const reply = source.reference.surfaces.channel.reply
	reply.body = {
		room: "{address.space}",
		content: [{ value: "{reply.text}" }],
		thread: "{address.thread}",
	}
	assert.throws(
		() => defineService(source),
		/channel\.reply\.body\.content\.0\.value: unavailable channel value \{reply\.text\}/u,
	)

	reply.body.content[0].value = "{text}"
	reply.static_body = { template: "{literal_value}" }
	const prepared = channelReplyRequest(
		defineService(source),
		{ space: "inbox", thread: null },
		"Hi",
	)
	assert.deepEqual(await prepared.request.json(), {
		room: "inbox",
		content: [{ value: "Hi" }],
		template: "{literal_value}",
	})
})

void test("shared-token guided channels leave account authorization with the host", async () => {
	const source = fromForm("channel", {
		...input,
		verifier: "shared_token",
		token_header: "X-Receiver",
		account: "",
	})
	const token = "fixture-receiver"
	const delivery = await receiveChannel(
		source,
		{ body, headers: new Headers({ "X-Receiver": token }) },
		token,
	)
	assert.equal(delivery.proof, "shared_token")
	assert.equal(delivery.account, undefined)
	assert.equal(delivery.messages[0].space, "inbox")
	assert.throws(
		() => fromForm("channel", { ...input, verifier: "shared_token", token_header: "X-Receiver" }),
		/account:/u,
	)
})

void test("guided reply addresses and body keys reject ambiguous configuration", () => {
	for (const reply_url of [
		"https://reply.example.test/v1?token=x",
		"https://u@reply.example.test/v1",
		"https://reply.example.test/v1/%2e%2e/messages",
		"https://reply.example.test/v1/{text}",
	]) {
		assert.throws(() => fromForm("channel", { ...input, reply_url }), /reply_url:/u)
	}
	assert.throws(() => fromForm("channel", { ...input, reply_text: "roomId" }), /reply_text:/u)
	assert.throws(() => fromForm("channel", { ...input, thread: "" }), /reply_thread:/u)
	assert.throws(() => fromForm("channel", { ...input, event_path: "" }), /event_path:/u)
})
