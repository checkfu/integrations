import assert from "node:assert/strict"
import { test } from "node:test"
import * as channel from "@checkfu/integrations/channel-messages"
import sample from "@checkfu/integrations/services/twilio"
import { signedRequest } from "@checkfu/integrations/testing"
import { defineService } from "@checkfu/integrations/validate"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const account = "AC" + "1".repeat(32)
const recipient = "+18005551212"
const sender = "+14158675310"
const id = "SM" + "2".repeat(32)
const url = "https://receiver.example.test/incoming"
const key = "sample-verification-token"
const nowMs = Date.parse("2026-12-09T12:00:00Z")
const prepared = { account, recipient, nowMs, maxAgeMs: 300_000 }
const receipt = {
	account_sid: account,
	sid: id,
	to: recipient,
	from: sender,
	body: "From the API",
	direction: "inbound",
	date_created: "Wed, 09 Dec 2026 11:58:00 +0000",
}

void test("a verified form callback locates a message and only the fresh governed API response supplies its content", async () => {
	// The message locator, API path and response fields are documented in the messaging API.
	// https://www.twilio.com/docs/messaging/api/message-resource#fetch-a-message-resource
	const form = new URLSearchParams({
		AccountSid: "ignored",
		To: "+19999999999",
		Body: "Untrusted form text",
		MessageSid: id,
	})
	const request = await signedRequest(sample.id, form.toString(), key, { receiverUrl: url })
	for (const source of [sample.id, defineService({ ...sample, id: "private-message-recipe" })]) {
		const lookup = await channel.prepareFormMessageLookup(source, request, key, {
			account,
			recipient,
			receiverUrl: url,
		})
		assert.equal(lookup?.credential, "basic")
		assert.equal(
			lookup?.request.url,
			`https://api.twilio.com/2010-04-01/Accounts/${account}/Messages/${id}.json`,
		)
		assert.equal(lookup?.request.redirect, "manual")
		assert.equal(lookup?.request.headers.has("authorization"), false)
		assert.equal(
			await channel.prepareFormMessageLookup(source, request, "wrong-key", {
				account,
				recipient,
				receiverUrl: url,
			}),
			null,
		)
		assert.equal(
			await channel.prepareFormMessageLookup(source, request, key, {
				account,
				recipient,
				receiverUrl: url + "/other",
			}),
			null,
		)
		assert.equal(
			await channel.prepareFormMessageLookup(source, request, key, {
				account: "../other",
				recipient,
				receiverUrl: url,
			}),
			null,
		)
		assert.deepEqual(
			await channel.readFormMessageLookup(source, Response.json(receipt), lookup, prepared),
			{
				id,
				kind: "direct",
				route: recipient,
				space: sender,
				sender,
				text: "From the API",
				thread: null,
			},
		)
		const invalid = [
			{ account_sid: "AC" + "3".repeat(32) },
			{ sid: "SM" + "3".repeat(32) },
			{ to: "+19999999999" },
			{ from: "not-a-number" },
			{ direction: "outbound-api" },
			{ date_created: "Wed, 09 Dec 2026 11:50:00 +0000" },
			{ date_created: "Wed, 09 Dec 2026 12:02:00 +0000" },
		]
		for (const patch of invalid) {
			assert.equal(
				await channel.readFormMessageLookup(
					source,
					Response.json({ ...receipt, ...patch }),
					lookup,
					prepared,
				),
				null,
			)
		}
		assert.equal(
			await channel.readFormMessageLookup(
				source,
				Response.json(receipt, { status: 404 }),
				lookup,
				prepared,
			),
			null,
		)
		assert.equal(
			await channel.readFormMessageLookup(source, Response.json(receipt), lookup, {
				...prepared,
				recipient: "+19999999999",
			}),
			null,
		)
	}
})

void test("aliases of a signed form never establish a resource ID or a routable message", async () => {
	const options = { account, recipient, receiverUrl: url }
	const plain = await signedRequest(sample.id, `A=1&MessageSid=${id}`, key, options)
	const alias = { ...plain, body: new TextEncoder().encode(`A=1MessageSid${id}`) }
	assert.ok((await verifyWebhook(sample.id, alias, key, options)).ok)
	assert.equal(await channel.prepareFormMessageLookup(sample.id, alias, key, options), null)
	assert.ok(await channel.prepareFormMessageLookup(sample.id, plain, key, options))

	for (const mutate of [
		(definition) => {
			definition.reference.surfaces.channel.form_message_lookup.request =
				"POST /accounts/{account}/{resource_id}"
		},
		(definition) => {
			definition.reference.surfaces.channel.form_message_lookup.request =
				"GET /another-account/{resource_id}"
		},
		(definition) => {
			definition.reference.surfaces.channel.form_message_lookup.response.when = {}
		},
		(definition) => {
			definition.reference.surfaces.channel.form_message_lookup.credential = "auth_token"
		},
		(definition) => {
			definition.reference.surfaces.events.verify.signed_content = "{body}"
		},
	]) {
		const definition = /** @type {any} */ (structuredClone(sample))
		mutate(definition)
		assert.throws(() => defineService(definition), /form_message_lookup/u)
	}
})

void test("the owned recipient and reply transport use one account and the configured addresses", async () => {
	const address = { account, recipient }
	const install = channel.formMessageInstallationRequest(sample.id, address)
	assert.equal(
		install?.url,
		`https://api.twilio.com/2010-04-01/Accounts/${account}/IncomingPhoneNumbers.json?PhoneNumber=%2B18005551212`,
	)
	const entry = { account_sid: account, phone_number: recipient, capabilities: { sms: true } }
	assert.ok(
		await channel.readFormMessageInstallation(
			sample.id,
			Response.json({
				next_page_uri: null,
				incoming_phone_numbers: [entry],
			}),
			address,
		),
	)
	for (const body of [
		{ next_page_uri: "/another", incoming_phone_numbers: [entry] },
		{ next_page_uri: null, incoming_phone_numbers: [entry, entry] },
		{ next_page_uri: null, incoming_phone_numbers: [{ ...entry, capabilities: { sms: false } }] },
	]) {
		assert.equal(
			await channel.readFormMessageInstallation(sample.id, Response.json(body), address),
			false,
		)
	}
	const reply = channel.formMessageReplyRequest(sample.id, address, sender, "Reply")
	assert.equal(reply?.method, "POST")
	assert.equal(reply?.url, `https://api.twilio.com/2010-04-01/Accounts/${account}/Messages.json`)
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await reply?.text())), {
		From: recipient,
		To: sender,
		Body: "Reply",
	})
	assert.equal(channel.formMessageReplyRequest(sample.id, address, recipient, "Reply"), null)
	const answer = { account_sid: account, sid: id, from: recipient, to: sender }
	assert.ok(
		await channel.readFormMessageReply(
			sample.id,
			Response.json(answer, { status: 201 }),
			address,
			sender,
		),
	)
	assert.equal(
		await channel.readFormMessageReply(
			sample.id,
			Response.json({ ...answer, to: recipient }, { status: 201 }),
			address,
			sender,
		),
		false,
	)
	assert.equal(
		channel.formMessageTransport(sample.id)?.acknowledgement.text,
		"<Response></Response>",
	)
})
