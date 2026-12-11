import assert from "node:assert/strict"
import { test } from "node:test"
import { catalogByKind } from "@checkfu/integrations/catalog"
import * as channels from "@checkfu/integrations/channel-messages"
import teams from "@checkfu/integrations/services/microsoft-teams"
import { defineService } from "@checkfu/integrations/validate"

const tenant = "2432b57b-0abd-43db-aa7b-16eadd115d34"
const team = "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b"
const space = "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2"
const sender = "8c0a1a67-50ce-4114-bb6c-da9c5dbcf6ca"
const subscription = "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c"
const token = "fixture-client-state-used-only-for-notifications"
const nonce = "fixture_validation_".padEnd(48, "x")
const callback = `https://receiver.example.test/notify/${nonce}`
const lifecycleCallback = `https://receiver.example.test/lifecycle/${nonce}`
const nowMs = Date.parse("2026-12-09T12:00:00Z")
const expiresAt = "2026-12-10T12:00:00.000Z"
const input = {
	inputs: { team, channel: space },
	callback,
	lifecycleCallback,
	nonce,
	token,
	nowMs,
	sender,
	expiresAt,
}
const resource = `/teams/${team}/channels/${space}/messages`
const source = teams.id

void test("resource subscription creation and renewal verify the same delegated channel and exact callback URLs", async () => {
	// https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage#example-3-subscribe-to-messages-and-replies-in-a-channel-without-resource-data
	for (const definition of [source, defineService({ ...teams, id: "private-managed-resource" })]) {
		assert.deepEqual(channels.channelResourceSubscriptionLifetime(definition), {
			minSeconds: 2700,
			maxSeconds: 259_200,
		})
		assert.equal(channels.channelResourceSubscriptionLifetime("unlisted-fixture"), null)
		const planned = channels.createChannelResourceSubscription(definition, input)
		assert.equal(planned?.request.url, "https://graph.microsoft.com/v1.0/subscriptions")
		assert.equal(planned?.request.method, "POST")
		assert.equal(planned?.request.redirect, "manual")
		assert.equal(planned?.request.headers.has("authorization"), false)
		const payload = await planned?.request.json()
		assert.deepEqual(payload, {
			resource,
			changeType: "created",
			notificationUrl: callback,
			lifecycleNotificationUrl: lifecycleCallback,
			includeResourceData: false,
			expirationDateTime: expiresAt,
			clientState: token,
		})
		const receipt = { ...payload, id: subscription, creatorId: sender }
		assert.deepEqual(
			await channels.readChannelResourceSubscription(
				definition,
				Response.json(receipt, { status: 201 }),
				input,
			),
			{ id: subscription, expiresAt },
		)
		for (const patch of [
			{ resource: "/teams/another/channels/else/messages" },
			{ notificationUrl: callback + "/another" },
			{ lifecycleNotificationUrl: callback },
			{ creatorId: team },
			{ clientState: "not-our-token" },
			{ expirationDateTime: "2026-12-11T12:00:00Z" },
			{ changeType: "deleted" },
		]) {
			assert.equal(
				await channels.readChannelResourceSubscription(
					definition,
					Response.json({ ...receipt, ...patch }, { status: 201 }),
					input,
				),
				null,
			)
		}
		assert.deepEqual(
			await channels.readChannelResourceSubscription(
				definition,
				Response.json({ ...receipt, clientState: null }),
				input,
				subscription,
			),
			{ id: subscription, expiresAt },
		)
		assert.equal(
			await channels.readChannelResourceSubscription(
				definition,
				Response.json(receipt),
				input,
				team,
			),
			null,
		)
		assert.equal(
			channels.createChannelResourceSubscription(definition, {
				...input,
				expiresAt: "2026-12-09T12:30:00Z",
			}),
			null,
		)
		assert.equal(
			channels.createChannelResourceSubscription(definition, {
				...input,
				expiresAt: "2026-12-13T12:00:00Z",
			}),
			null,
		)
		assert.equal(
			channels.createChannelResourceSubscription(definition, {
				...input,
				callback: "https://receiver.example.test/unguarded",
			}),
			null,
		)
		const maintenance = channels.maintainChannelResourceSubscription(
			definition,
			subscription,
			input,
		)
		assert.equal(
			maintenance?.confirm.url,
			`https://graph.microsoft.com/v1.0/subscriptions/${subscription}`,
		)
		assert.equal(maintenance?.renew.method, "PATCH")
		assert.deepEqual(await maintenance?.renew.json(), { expirationDateTime: expiresAt })
		assert.equal(maintenance?.remove.method, "DELETE")
		assert.equal(maintenance?.remove.url, maintenance?.confirm.url)
	}
})

void test("POST validation only reflects a single plain token on either exact pending path", () => {
	const request = (url, method = "POST", body = new Uint8Array()) => ({ url, method, body })
	for (const url of [callback, lifecycleCallback]) {
		assert.deepEqual(
			channels.channelResourceValidation(
				source,
				request(url + "?validationToken=test%20token%2B"),
				input,
			),
			{
				status: 200,
				headers: {
					"content-type": "text/plain; charset=utf-8",
					"cache-control": "no-store",
					"x-content-type-options": "nosniff",
				},
				body: "test token+",
			},
		)
	}
	for (const rejected of [
		request(callback + "?validationToken=x", "GET"),
		request(callback + "?validationToken=x", "POST", new Uint8Array([1])),
		request(callback + "?validationToken=x&validationToken=y"),
		request(callback + "?validationToken=%3Cscript%3E"),
		request(callback + "/other?validationToken=x"),
		request(
			callback.replace("receiver.example.test", "different.example.test") + "?validationToken=x",
		),
	]) {
		assert.equal(channels.channelResourceValidation(source, rejected, input), null)
	}
})

void test("lifecycle notices expose only authenticated deduplicated maintenance intents", async () => {
	// https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events#structure-of-a-lifecycle-notification
	const row = { subscriptionId: subscription, clientState: token, tenantId: tenant }
	/** @param {unknown[]} rows @param {import("@checkfu/integrations/channel-messages").CatalogChannelSource} [definition] */
	const verify = (rows, definition = source) =>
		channels.channelResourceLifecycle(
			definition,
			new TextEncoder().encode(JSON.stringify({ value: rows })),
			{
				subscription,
				tenant,
				secret: token,
				inputs: input.inputs,
			},
		)
	for (const change of [
		{ ...row, clientState: "wrong", lifecycleEvent: "subscriptionRemoved" },
		{ ...row, tenantId: team, lifecycleEvent: "subscriptionRemoved" },
		{ ...row, subscriptionId: team, lifecycleEvent: "subscriptionRemoved" },
		{ ...row, lifecycleEvent: "made-up" },
	]) {
		assert.deepEqual(await verify([change]), [])
	}
	assert.deepEqual(
		await verify([
			{ ...row, lifecycleEvent: "missed" },
			{ ...row, lifecycleEvent: "reauthorizationRequired" },
			{ ...row, lifecycleEvent: "subscriptionRemoved" },
			{ ...row, lifecycleEvent: "subscriptionRemoved" },
		]),
		["renew", "recreate"],
	)

	// A custom definition reuses the same interpreter with an alternate lifecycle mapping.
	const custom = /** @type {any} */ (structuredClone(teams))
	custom.id = "custom-resource-registration"
	const rule = custom.reference.surfaces.channel.resource_notification
	rule.registration.lifecycle.actions.missed = "resync"
	assert.deepEqual(await verify([{ ...row, lifecycleEvent: "missed" }], defineService(custom)), [
		"resync",
	])
})

void test("registration definitions reject drift before generation or custom setup", () => {
	for (const change of [
		(registration) => {
			registration.resource = "/teams/{team}/messages"
		},
		(registration) => {
			registration.create.strict = "{sender}"
		},
		(registration) => {
			delete registration.create.clientState
		},
		(registration) => {
			registration.renew.clientState = "{secret}"
		},
		(registration) => {
			registration.receipt.creator = registration.receipt.id
		},
		(registration) => {
			registration.lifecycle.actions.off = "disable"
		},
		(registration) => {
			delete registration.setup.input_labels.team
		},
	]) {
		const custom = /** @type {any} */ (structuredClone(teams))
		custom.id = "invalid-resource-registration"
		change(custom.reference.surfaces.channel.resource_notification.registration)
		assert.throws(() => defineService(custom), /resource_notification[.]registration/u)
	}
})

void test("finds a pending registration through the same fixed collection and bounded opaque pages", async () => {
	// https://learn.microsoft.com/en-us/graph/api/subscription-list
	// https://learn.microsoft.com/en-us/graph/paging
	const collection = "https://graph.microsoft.com/v1.0/subscriptions"
	const pageLink = collection + "?%24skiptoken=A%2B%2F%3D"
	const receipt = {
		id: subscription,
		creatorId: sender,
		resource,
		expirationDateTime: expiresAt,
		notificationUrl: callback,
		lifecycleNotificationUrl: lifecycleCallback,
		changeType: "created",
	}
	for (const definition of [
		source,
		defineService({ ...teams, id: "custom-registration-lookup" }),
	]) {
		const prepared = channels.channelResourceSubscriptionListRequest(definition, input)
		assert.equal(prepared?.request.url, collection)
		assert.equal(prepared?.request.method, "GET")
		assert.equal(prepared?.request.redirect, "manual")
		assert.equal(prepared?.request.headers.has("authorization"), false)
		assert.deepEqual(
			await channels.readChannelResourceSubscriptionPage(
				definition,
				Response.json({
					value: [
						{ ...receipt, creatorId: team },
						{ ...receipt, clientState: "wrong" },
					],
					"@odata.nextLink": pageLink,
				}),
				input,
			),
			{ match: null, next: pageLink },
		)
		assert.equal(
			channels.channelResourceSubscriptionListRequest(definition, input, pageLink)?.request.url,
			pageLink,
		)
		assert.deepEqual(
			await channels.readChannelResourceSubscriptionPage(
				definition,
				Response.json({
					value: [{ ...receipt, notificationUrl: callback + "/elsewhere" }, receipt],
				}),
				input,
			),
			{ match: { id: subscription, expiresAt }, next: null },
		)
		assert.equal(
			await channels.readChannelResourceSubscriptionPage(
				definition,
				Response.json({
					value: [receipt, { ...receipt, id: team }],
				}),
				input,
			),
			null,
		)
		for (const next of [
			collection,
			collection + "?$skiptoken=",
			collection + "?$skiptoken=a&$expand=app",
			pageLink.replace("/subscriptions", "/users"),
			pageLink.replace("graph.microsoft.com", "other.example.test"),
			pageLink + "#outside",
		]) {
			assert.equal(channels.channelResourceSubscriptionListRequest(definition, input, next), null)
			assert.equal(
				await channels.readChannelResourceSubscriptionPage(
					definition,
					Response.json({
						value: [receipt],
						"@odata.nextLink": next,
					}),
					input,
				),
				null,
			)
		}
	}
})

void test("describes managed resource setup and the exact credential path requirements from YAML", () => {
	const capability = catalogByKind.channel
		.find((entry) => entry.id === source)
		?.capabilities.find((capability) => capability.kind === "channel")
	assert.deepEqual(capability, {
		kind: "channel",
		surface: "channel",
		supported: false,
		evidence: "none",
		resourceSubscriptionSetup: true,
	})
	for (const definition of [source, defineService({ ...teams, id: "custom-resource-setup" })]) {
		const setup = channels.channelResourceSubscriptionSetup(definition)
		assert.equal(setup?.tenantLabel, "Tenant ID")
		assert.equal(setup?.credential, "graph_channel")
		assert.deepEqual(
			setup?.fields.map(({ id, label }) => [id, label]),
			[
				["team", "Team ID"],
				["channel", "Channel ID"],
			],
		)
		assert.equal(
			setup?.fields.every(({ id, pattern }) => new RegExp(pattern, "u").test(input.inputs[id])),
			true,
		)
		assert.deepEqual(channels.channelResourceSubscriptionDestinations(definition, input.inputs), {
			exact: ["https://graph.microsoft.com/v1.0/me"],
			prefixes: [
				"https://graph.microsoft.com/v1.0/subscriptions",
				`https://graph.microsoft.com/v1.0/teams/${team}/channels/${encodeURIComponent(space)}/messages`,
			],
		})
		assert.equal(
			channels.channelResourceSubscriptionDestinations(definition, { team, channel: "../escape" }),
			null,
		)
	}
})
