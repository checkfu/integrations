import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import {
	channelReplyRequest,
	readChannelReply,
	receiveChannel,
	receiveChannelDeliveries,
	splitText,
} from "@checkfu/integrations/channel-messages"
import whatsapp from "@checkfu/integrations/services/whatsapp"
import { validateReference } from "../scripts/catalog-yaml.mjs"

const secret = "fixture-whatsapp-app-key"
const [phoneId, otherPhoneId] = ["106540352242922", "106540352242921"]
const first = "US.13491208655302741918"
const second = "US.13491208655302741919"
const message = (sender, id, text, type = "text") => ({
	from_user_id: sender,
	id,
	type,
	text: { body: text },
})
const change = (phone, contents) => ({
	field: "messages",
	value: { messaging_product: "whatsapp", metadata: { phone_number_id: phone }, ...contents },
})
const signed = (...changes) => {
	const body = Buffer.from(
		JSON.stringify({
			object: "whatsapp_business_account",
			entry: [{ id: "business-fixture", changes }],
		}),
	)
	// Meta's WhatsApp endpoint authenticates the original bytes with the app secret.
	// https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint#validation
	const signature = createHmac("sha256", secret).update(body).digest("hex")
	return { body, headers: new Headers({ "X-Hub-Signature-256": "sha256=" + signature }) }
}

void test("nested signed text items retain each message, sender and outer account", async () => {
	const request = signed(
		change(phoneId, {
			messages: [
				message(first, "id-one", "One"),
				message(second, "wamid.c2Vjb25kIQ==", "Two"),
				message(first, "image-id", "Not text", "image"),
				{ id: "missing-sender", type: "text", text: { body: "Ignore" } },
				{ ...message(first, "group-id", "Shared text"), group_id: "group-fixture" },
			],
		}),
		change(otherPhoneId, { messages: [message(first, "id-three", "Three")] }),
		change(undefined, { messages: [message(first, "no-account", "Ignore")] }),
		change("me", { messages: [message(first, "invalid-account", "Ignore")] }),
		change(phoneId, {
			messaging_product: "other",
			messages: [message(first, "other-product", "Ignore")],
		}),
		change(phoneId, { statuses: [{ id: "delivery-status" }] }),
	)
	const deliveries = await receiveChannelDeliveries("whatsapp", request, secret)
	assert.deepEqual(deliveries, [
		{
			proof: "signature",
			account: phoneId,
			messages: [
				{ kind: "direct", space: first, sender: first, id: "id-one", text: "One", thread: null },
			],
		},
		{
			proof: "signature",
			account: phoneId,
			messages: [
				{
					kind: "direct",
					space: second,
					sender: second,
					id: "wamid.c2Vjb25kIQ==",
					text: "Two",
					thread: null,
				},
			],
		},
		{
			proof: "signature",
			account: otherPhoneId,
			messages: [
				{
					kind: "direct",
					space: first,
					sender: first,
					id: "id-three",
					text: "Three",
					thread: null,
				},
			],
		},
	])
	assert.equal(await receiveChannel("whatsapp", request, secret), null)
	const changed = {
		...request,
		body: Buffer.from(request.body.toString().replace("One", "Tampered")),
	}
	assert.equal(await receiveChannelDeliveries("whatsapp", changed, secret), null)
	assert.equal(await receiveChannelDeliveries("whatsapp", request, "invalid"), null)
	const status = signed(change(phoneId, { statuses: [{ id: "receipt" }] }))
	assert.deepEqual(await receiveChannelDeliveries("whatsapp", status, secret), [])
	const single = signed(change(otherPhoneId, { messages: [message(second, "one", "Text")] }))
	assert.equal((await receiveChannel("whatsapp", single, secret))?.messages[0]?.id, "one")
})

void test("configured reply routes preserve HTTPS origin and parse a per-message receipt", async () => {
	const address = { route: phoneId, space: first, thread: null }
	const reply = channelReplyRequest("whatsapp", address, "Hello")
	assert.equal(reply.credential, "access_token")
	assert.equal(reply.request.url, "https://graph.facebook.com/v27.0/" + phoneId + "/messages")
	assert.equal(reply.request.redirect, "manual")
	assert.equal(reply.request.headers.has("authorization"), false)
	assert.deepEqual(await reply.request.json(), {
		messaging_product: "whatsapp",
		recipient_type: "individual",
		recipient: first,
		type: "text",
		text: { body: "Hello" },
	})
	assert.throws(
		() => channelReplyRequest("whatsapp", { ...address, route: "path/other" }, "Hello"),
		/channel route/u,
	)
	assert.throws(
		() => channelReplyRequest("whatsapp", { ...address, route: "%2f" }, "Hello"),
		/channel route/u,
	)
	assert.throws(
		() => channelReplyRequest("whatsapp", { ...address, route: "me" }, "Hello"),
		/channel route/u,
	)
	assert.throws(
		() => channelReplyRequest("whatsapp", { space: first, thread: null }, "Hello"),
		/channel route/u,
	)
	assert.deepEqual(
		await readChannelReply("whatsapp", Response.json({ messages: [{ id: "reply-id" }] })),
		{
			ok: true,
			id: "reply-id",
		},
	)
	assert.deepEqual(await readChannelReply("whatsapp", Response.json({ messages: [{ id: "" }] })), {
		ok: false,
		id: null,
	})
	assert.throws(
		() => channelReplyRequest("whatsapp", address, "x".repeat(4097)),
		/Invalid channel reply/u,
	)
	assert.deepEqual(
		splitText("whatsapp", "x".repeat(4097)).map((chunk) => chunk.length),
		[4096, 1],
	)
})

void test("nested channel rules require a signed webhook batch and a common item path", () => {
	const reference = /** @type {any} */ (structuredClone(whatsapp.reference))
	const rules = reference.surfaces.channel.messages
	assert.doesNotThrow(() => validateReference(reference, "services"))
	delete reference.surfaces.events.batch
	assert.throws(() => validateReference(reference, "services"), /signed webhook batch/u)
	reference.surfaces.events.batch = whatsapp.reference.surfaces.events.batch
	rules.push({ ...rules[0], each: "body.value.another" })
	assert.throws(() => validateReference(reference, "services"), /same item path/u)
})

void test("signed conversations plan only the owned account read before receiving a signed message", async () => {
	const { channelSignedConversationCheck, readChannelSignedConversationIdentity } =
		await import("@checkfu/integrations/channel-messages")
	const check = channelSignedConversationCheck("whatsapp", phoneId)
	assert.equal(check.credential, "access_token")
	assert.equal(check.identity.method, "GET")
	assert.equal(check.identity.url, "https://graph.facebook.com/v27.0/" + phoneId)
	assert.equal(check.identity.headers.has("authorization"), false)
	assert.equal(check.identity.redirect, "manual")
	assert.equal(channelSignedConversationCheck("whatsapp", "me"), null)
	assert.equal(channelSignedConversationCheck("line", phoneId), null)
	const incorrect = /** @type {any} */ (structuredClone(whatsapp.reference))
	incorrect.surfaces.channel.signed_conversation.identity_setting = "unknown"
	assert.throws(() => validateReference(incorrect, "services"), /identity_setting/u)
	const mutation = /** @type {any} */ (structuredClone(whatsapp))
	mutation.reference.surfaces.api.check.request = "POST /v27.0/{phone_number_id}"
	assert.throws(() => validateReference(mutation.reference, "services"), /identity_setting/u)
	assert.equal(channelSignedConversationCheck(mutation, phoneId), null)
	for (const field of ["route", "sender", "space", "id", "text", "reply_recipient"]) {
		const invalid = /** @type {any} */ (structuredClone(whatsapp.reference))
		const channel = invalid.surfaces.channel
		if (field === "route") {
			channel.route = phoneId
		} else if (field === "reply_recipient") {
			channel.reply.body.recipient = first
		} else {
			channel.messages[0][field] = first
		}
		assert.throws(() => validateReference(invalid, "services"), /signed_conversation/u, field)
	}
	assert.equal(
		await readChannelSignedConversationIdentity("whatsapp", Response.json({ id: phoneId })),
		phoneId,
	)
	assert.equal(
		await readChannelSignedConversationIdentity("whatsapp", Response.json({ id: "" })),
		null,
	)
	assert.equal(
		await readChannelSignedConversationIdentity(
			"whatsapp",
			Response.json({ id: phoneId }, { status: 403 }),
		),
		null,
	)
})
