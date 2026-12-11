import assert from "node:assert/strict"
import { test } from "node:test"
import * as channels from "@checkfu/integrations/channel-messages"
import teams from "@checkfu/integrations/services/microsoft-teams"
import { defineService } from "@checkfu/integrations/validate"

const tenant = "2432b57b-0abd-43db-aa7b-16eadd115d34"
const team = "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b"
const space = "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2"
const subscription = "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c"
const id = "1612293113399"
const secret = "fixture-registration-state"
const client = { tenant, subscription, secret, inputs: { team, channel: space } }
const resource = `teams('${team}')/channels('${space}')/messages('${id}')`
const row = {
	subscriptionId: subscription,
	tenantId: tenant,
	clientState: secret,
	changeType: "created",
	resource,
	resourceData: { id },
}
const encode = (value) => new TextEncoder().encode(JSON.stringify(value))

void test("subscription-scoped notification rows can only locate messages in the configured channel", async () => {
	// The notification is the documented basic Teams message notification, wrapped in the Graph delivery envelope.
	// https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage#notifications-without-resource-data
	const foreign = { ...row, resource: resource.replace(space, "19:wrong@thread.tacv2") }
	const fork = {
		...row,
		resource: resource.replace("/messages(", "/messages('previous')/replies("),
	}
	for (const source of [teams.id, defineService({ ...teams, id: "private-resource-channel" })]) {
		for (const refused of [
			{ ...row, clientState: "same-len-wrong-value" },
			{ ...row, subscriptionId: team },
			{ ...row, tenantId: team },
			{ ...row, changeType: "updated" },
			foreign,
			fork,
		]) {
			assert.deepEqual(
				await channels.channelResourceRequests(source, encode({ value: [refused] }), client),
				[],
			)
		}
		const delivery = await channels.channelResourceRequests(
			source,
			encode({
				value: [
					{ ...row, clientState: "same-len-wrong-value" },
					{ ...row, subscriptionId: team },
					{ ...row, tenantId: team },
					{ ...row, changeType: "updated" },
					foreign,
					fork,
					{ ...row, resourceData: { id: "../secrets" } },
					row,
					row,
				],
			}),
			client,
		)
		assert.equal(delivery.length, 1)
		assert.equal(delivery[0].id, id)
		assert.equal(delivery[0].credential, "graph_channel")
		assert.equal(
			delivery[0].request.url,
			`https://graph.microsoft.com/v1.0/teams/${team}/channels/${encodeURIComponent(space)}/messages/${id}`,
		)
		assert.equal(delivery[0].request.redirect, "manual")
		const restored = channels.channelResourceMessageRequest(source, client.inputs, delivery[0].id)
		assert.equal(restored?.request.url, delivery[0].request.url)
		assert.equal(restored?.request.redirect, "manual")
		assert.equal(channels.channelResourceMessageRequest(source, client.inputs, "../wrong"), null)
		assert.equal(
			channels.channelResourceMessageRequest(
				source,
				{ ...client.inputs, channel: "//elsewhere.example" },
				id,
			),
			null,
		)
		assert.equal(delivery[0].request.headers.has("authorization"), false)
		assert.equal(JSON.stringify(delivery).includes(secret), false)
		assert.equal(
			await channels.channelResourceRequests(
				source,
				encode({ value: Array.from({ length: 33 }, () => row) }),
				client,
			),
			null,
		)
		assert.equal(
			await channels.channelResourceRequests(source, encode({ value: [row] }), {
				...client,
				inputs: { team, channel: "../outside" },
			}),
			null,
		)
	}
})

void test("message content and identity come from the credentialed, scoped resource response", async () => {
	const [lookup] = await channels.channelResourceRequests(
		teams.id,
		encode({ value: [row] }),
		client,
	)
	const body = {
		id,
		channelIdentity: { teamId: team, channelId: space },
		replyToId: null,
		deletedDateTime: null,
		createdDateTime: "2026-12-09T12:00:00.1234567Z",
		messageType: "message",
		from: { user: { id: "8ea0e38b-efb3-4757-924a-5f94061cf8c2" } },
		body: { content: "<p>Canonical message</p>", contentType: "html" },
	}
	const time = { nowMs: Date.parse("2026-12-09T12:00:01Z"), maxAgeMs: 60_000 }
	assert.deepEqual(
		await channels.readChannelResourceMessage(
			teams.id,
			Response.json(body),
			lookup,
			client.inputs,
			time,
		),
		{
			id,
			sender: body.from.user.id,
			content: "<p>Canonical message</p>",
			format: "html",
			occurredAt: 1_796_817_600_123,
		},
	)
	for (const patch of [
		{ id: "different" },
		{ channelIdentity: { teamId: "different", channelId: space } },
		{ channelIdentity: { teamId: team, channelId: "19:different@thread.tacv2" } },
		{ replyToId: "previous" },
		{ deletedDateTime: "2026-12-09T12:00:00Z" },
		{ from: { application: { id: "bot" }, user: null } },
		{ body: { content: "text", contentType: "unknown" } },
		{ createdDateTime: "2026-12-09T11:00:00Z" },
		{ createdDateTime: "2026-12-09T12:00:02Z" },
	]) {
		assert.equal(
			await channels.readChannelResourceMessage(
				teams.id,
				Response.json({ ...body, ...patch }),
				lookup,
				client.inputs,
				time,
			),
			null,
		)
	}
	assert.equal(
		await channels.readChannelResourceMessage(
			teams.id,
			Response.json(body),
			lookup,
			client.inputs,
			{
				...time,
				ignoreSender: body.from.user.id,
			},
		),
		null,
	)
	assert.equal(
		await channels.readChannelResourceMessage(
			teams.id,
			Response.json(body),
			{
				...lookup,
				request: new Request("https://elsewhere.example.com/"),
			},
			client.inputs,
			time,
		),
		null,
	)
})

void test("resource notification definitions reject movable origins and unscoped reads", () => {
	for (const [field, value] of [
		["base_url", "https://graph.microsoft.com/path"],
		["base_url", "https://{host}.example.com"],
		["credential", "undeclared"],
		["request", "/messages/{id}"],
		["request", "/teams/{team}/{channel}.json/{id}"],
		["resource_template", "chats('{channel}')/messages('{id}')"],
	]) {
		const definition = /** @type {any} */ (structuredClone(teams))
		definition.reference.surfaces.channel.resource_notification[field] = value
		assert.throws(() => defineService(definition), /resource_notification/u)
	}
})

void test("delegated replies use the checked author and the same admitted root", async () => {
	// https://learn.microsoft.com/en-us/graph/api/chatmessage-post-replies?view=graph-rest-1.0
	const author = "8c0a1a67-50ce-4114-bb6c-da9c5dbcf6ca"
	const [lookup] = await channels.channelResourceRequests(
		teams.id,
		encode({ value: [row] }),
		client,
	)
	const check = channels.channelResourceIdentityRequest(teams.id)
	assert.equal(check?.request.url, "https://graph.microsoft.com/v1.0/me")
	const sender = await channels.readChannelResourceIdentity(teams.id, Response.json({ id: author }))
	assert.equal(sender, author)
	const prepared = channels.channelResourceReplyRequest(
		teams.id,
		lookup,
		client.inputs,
		"Reply with <plain> text",
	)
	assert.equal(prepared?.credential, check?.credential)
	assert.equal(prepared?.request.url, lookup.request.url + "/replies")
	assert.equal(prepared?.request.method, "POST")
	assert.deepEqual(await prepared?.request.json(), {
		body: { contentType: "text", content: "Reply with <plain> text" },
	})
	assert.equal(
		channels.channelResourceReplyRequest(
			teams.id,
			lookup,
			{ ...client.inputs, channel: "19:another@thread.tacv2" },
			"Reply",
		),
		null,
	)
	const receipt = {
		id: "1591039710682",
		replyToId: id,
		from: { user: { id: author, tenantId: tenant } },
	}
	const expected = { parent: id, sender, tenant }
	assert.equal(
		await channels.readChannelResourceReply(
			teams.id,
			Response.json(receipt, { status: 201 }),
			expected,
		),
		receipt.id,
	)
	for (const changed of [
		{ ...receipt, replyToId: "other-message" },
		{ ...receipt, from: { user: { id: "other-user", tenantId: tenant } } },
		{ ...receipt, from: { user: { id: author, tenantId: team } } },
	]) {
		assert.equal(
			await channels.readChannelResourceReply(
				teams.id,
				Response.json(changed, { status: 201 }),
				expected,
			),
			null,
		)
	}
})
