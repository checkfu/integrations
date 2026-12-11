import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import {
	channelReplyRequest,
	channelSignedConversationCheck,
	readChannelReply,
	readChannelSignedConversationIdentity,
	receiveChannel,
} from "@checkfu/integrations/channel-messages"
import linq from "@checkfu/integrations/services/linq"
import { defineService } from "@checkfu/integrations/validate"

void test("a reply definition can require the host's stable idempotency key", async () => {
	const source = /** @type {any} */ (structuredClone(linq))
	source.id = "private-idempotent-chat"
	source.reference.surfaces.channel.reply.idempotency_key = true
	const address = { space: "15fc5a73-aace-49f4-b303-8ee70851eb7e", thread: null }
	const definition = defineService(source)
	// Photon documents one idempotency key per logical reply, reused after a timeout.
	// https://photon.codes/docs/beta/get-started/send-messages
	const options = { idempotencyKey: "reply-fixture-message-1" }
	const first = channelReplyRequest(definition, address, "Hello", undefined, options).request
	const retry = channelReplyRequest(definition, address, "Hello", undefined, options).request
	assert.equal(first.headers.get("idempotency-key"), options.idempotencyKey)
	assert.equal(retry.headers.get("idempotency-key"), options.idempotencyKey)
	assert.equal(first.headers.has("authorization"), false)
	assert.equal(first.redirect, "manual")
	assert.equal(first.url, retry.url)
	assert.deepEqual(await first.json(), await retry.json())
	const unrelated = channelReplyRequest("linq", address, "Hello", undefined, options).request
	assert.equal(unrelated.headers.has("idempotency-key"), false)
	assert.throws(() => channelReplyRequest(definition, address, "Hello"), /idempotency key/iu)
	for (const idempotencyKey of ["", "bad\r\nkey", "contains a space", "x".repeat(256)]) {
		assert.throws(
			() => channelReplyRequest(definition, address, "Hello", undefined, { idempotencyKey }),
			/idempotency key/iu,
		)
	}

	const staticHeader = structuredClone(source)
	staticHeader.reference.surfaces.api.headers = { "Idempotency-Key": "fixed" }
	assert.throws(
		() => channelReplyRequest(defineService(staticHeader), address, "Hello", undefined, options),
		/idempotency key/iu,
	)
	const credentialHeader = structuredClone(source)
	credentialHeader.reference.surfaces.api.accepts[0].send.header = "Idempotency-Key"
	assert.throws(
		() =>
			channelReplyRequest(defineService(credentialHeader), address, "Hello", undefined, options),
		/idempotency key/iu,
	)

	const invalid = structuredClone(source)
	invalid.reference.surfaces.channel.reply.idempotency_key = "Authorization"
	assert.throws(() => defineService(invalid), /reply.idempotency_key/u)
	const read = structuredClone(source)
	read.reference.surfaces.channel.reply.request = "GET /chats/{address.space}/messages"
	assert.throws(() => defineService(read), /reply.idempotency_key/u)
})

void test("a signed resource-addressed binding checks the exact private conversation before sending", async () => {
	const space = "15fc5a73-aace-49f4-b303-8ee70851eb7e"
	const source = /** @type {any} */ (structuredClone(linq))
	source.id = "private-resource-chat"
	source.reference.surfaces.channel.route_format = "digits"
	const privateSource = defineService(source)
	for (const catalogSource of ["linq", privateSource]) {
		const check = channelSignedConversationCheck(catalogSource, space, space)
		assert.equal(check.credential, "api_key")
		assert.equal(check.identity.method, "GET")
		assert.equal(check.identity.url, "https://api.linqapp.com/api/partner/v3/chats/" + space)
		assert.equal(check.identity.headers.has("Authorization"), false)
		assert.equal(check.identity.redirect, "manual")
		assert.equal(channelSignedConversationCheck(catalogSource, space, "another-chat"), null)
		assert.equal(channelSignedConversationCheck(catalogSource, space), null)
		assert.equal(channelSignedConversationCheck(catalogSource, "unsafe/path", "unsafe/path"), null)
		assert.equal(
			await readChannelSignedConversationIdentity(
				catalogSource,
				Response.json({ id: space, is_group: false }),
			),
			space,
		)
		for (const variant of [
			{ is_group: true },
			{ is_group: "false" },
			{},
			{ is_group: false, id: "" },
		]) {
			assert.equal(
				await readChannelSignedConversationIdentity(
					catalogSource,
					Response.json({ id: space, ...variant }),
				),
				null,
			)
		}
		const redirected = Response.json({ id: space, is_group: false })
		Object.defineProperty(redirected, "redirected", { value: true })
		assert.equal(await readChannelSignedConversationIdentity(catalogSource, redirected), null)
	}
})

void test("a resource-addressed binding requires matching read and reply paths and the original JSON bytes", () => {
	for (const mutate of [
		(channel) => {
			channel.signed_conversation.request = "POST /chats/{address.space}"
		},
		(channel) => {
			channel.signed_conversation.request = "GET /chats/{address.space}/other"
		},
		(channel) => {
			channel.signed_conversation.response_when = {}
		},
		(channel) => {
			channel.reply.request = "POST /other-chats/{address.space}/messages"
		},
		(channel) => {
			channel.reply.request = "POST /chats/{address.space}-other/messages"
		},
		(channel) => {
			channel.messages[0].space = "{header.chat}"
		},
		(channel) => {
			channel.route = "fixture-account-from-definition"
		},
	]) {
		const source = structuredClone(linq)
		mutate(source.reference.surfaces.channel)
		assert.throws(() => defineService(source), /reference\.surfaces\.channel/u)
	}
	const partial = /** @type {any} */ (structuredClone(linq))
	partial.reference.surfaces.events.more_verify = [
		{
			type: "hmac_sha256",
			encoding: "hex",
			header: "X-Signature",
			header_format: "{signature}",
			signed_content: "{body.data.chat.id}",
		},
	]
	assert.throws(() => defineService(partial), /exact body bytes/u)
	const token = /** @type {any} */ (structuredClone(linq))
	token.reference.surfaces.events.verify = { type: "token", header: "X-Endpoint-Token" }
	assert.throws(() => defineService(token), /signature over the raw JSON body/u)
	const missingSend = /** @type {any} */ (structuredClone(linq))
	delete missingSend.reference.surfaces.api.accepts[0].send
	assert.throws(() => defineService(missingSend), /API accepting the reply credential/u)
	const duplicate = /** @type {any} */ (structuredClone(linq))
	duplicate.reference.surfaces.api.accepts.unshift({ credential: "api_key" })
	assert.throws(() => defineService(duplicate), /API accepting the reply credential/u)
})

void test("a signed inbound message keeps its conversation and the reply uses the vendor's chat receipt", async () => {
	const [fixture] = linq.reference.surfaces.events.examples
	const auth = new Webhook(fixture.secret)
	const event = JSON.parse(fixture.body)
	const nowMs = Date.parse(fixture.at)
	const request = {
		body: Buffer.from(fixture.body),
		headers: new Headers(fixture.headers),
	}
	assert.equal(
		auth.sign(event.event_id, new Date(nowMs), fixture.body),
		fixture.headers["webhook-signature"],
	)
	const delivery = await receiveChannel("linq", request, fixture.secret, { nowMs })
	assert.deepEqual(delivery, {
		proof: "signature",
		account: event.partner_id,
		messages: [
			{
				id: event.data.id,
				kind: "direct",
				space: event.data.chat.id,
				thread: null,
				sender: event.data.sender_handle.id,
				text: "Fixture text",
			},
		],
	})
	const reply = channelReplyRequest("linq", delivery.messages[0], "Hello")
	assert.equal(reply.credential, "api_key")
	assert.equal(reply.request.method, "POST")
	assert.equal(
		reply.request.url,
		"https://api.linqapp.com/api/partner/v3/chats/" + event.data.chat.id + "/messages",
	)
	assert.equal(reply.request.headers.has("authorization"), false)
	assert.equal(reply.request.redirect, "manual")
	assert.deepEqual(await reply.request.json(), {
		message: { parts: [{ type: "text", value: "Hello" }] },
	})
	assert.deepEqual(
		await readChannelReply(
			"linq",
			Response.json({
				chat_id: event.data.chat.id,
				message: { id: "reply-id", delivery_status: "pending" },
			}),
		),
		{ ok: true, id: "reply-id" },
	)
	assert.deepEqual(
		await readChannelReply(
			"linq",
			Response.json({
				chat_id: event.data.chat.id,
				message: { delivery_status: "pending" },
			}),
		),
		{ ok: false, id: null },
	)

	const part = structuredClone(event)
	part.data.chat.is_group = true
	const signed = (value) => {
		const body = JSON.stringify(value)
		const headers = new Headers(fixture.headers)
		headers.set("webhook-signature", auth.sign(value.event_id, new Date(nowMs), body))
		return { body: Buffer.from(body), headers }
	}
	const shared = await receiveChannel("linq", signed(part), fixture.secret, { nowMs })
	assert.equal(shared.messages[0].kind, "shared")
	part.data.sender_handle.is_me = true
	assert.deepEqual(
		(await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages,
		[],
	)
	for (const allowed of [false, null, undefined]) {
		part.data.sender_handle.is_me = allowed
		assert.equal(
			(await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages[0].kind,
			"shared",
		)
	}
	part.webhook_version = "2025-01-01"
	assert.deepEqual(
		(await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages,
		[],
	)
	part.webhook_version = "2026-02-03"
	delete part.partner_id
	assert.deepEqual(
		(await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages,
		[],
	)
})
