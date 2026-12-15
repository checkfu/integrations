import assert from "node:assert/strict"
import { test } from "node:test"
import { channelAppManifest, channelSetupSteps, channels } from "@checkfu/integrations/channels"
import { setupSteps, webhooks } from "@checkfu/integrations/webhooks"
import {
	readSubscription,
	readUnsubscribe,
	subscribeRequest,
	subscriptionSetup,
	unsubscribeRequest,
} from "@checkfu/integrations/subscriptions"

const eventsUrl = "https://agents.example/channels/slack/events"

void test("the Slack app manifest carries the scopes, events and settings the channel's rules use", () => {
	const manifest = channelAppManifest("slack", { name: "Release bot", eventsUrl })
	assert.ok(manifest)
	assert.equal(manifest.format, "json")
	const body = JSON.parse(manifest.body)
	// https://docs.slack.dev/reference/app-manifest
	assert.deepEqual(body, {
		display_information: { name: "Release bot" },
		features: {
			app_home: {
				home_tab_enabled: false,
				messages_tab_enabled: true,
				messages_tab_read_only_enabled: false,
			},
			bot_user: { display_name: "Release bot", always_online: true },
		},
		oauth_config: {
			scopes: { bot: ["app_mentions:read", "chat:write", "files:read", "im:history"] },
		},
		settings: {
			event_subscriptions: { request_url: eventsUrl, bot_events: ["message.im", "app_mention"] },
			interactivity: { is_enabled: true, request_url: eventsUrl },
			org_deploy_enabled: false,
			socket_mode_enabled: false,
			token_rotation_enabled: false,
		},
	})
	assert.equal(
		manifest.createUrl,
		`https://api.slack.com/apps?new_app=1&manifest_json=${encodeURIComponent(manifest.body)}`,
	)
	const rules = channels.slack.surface
	const used = new Set([
		...rules.reply.scopes,
		...rules.typing.scopes,
		...rules.actions.post.scopes,
		.../** @type {ReadonlyArray<any>} */ (rules.messages).flatMap((rule) => [
			...(rule.manifest?.scopes ?? []),
			...(rule.files?.scopes ?? []),
		]),
	])
	assert.deepEqual(
		body.oauth_config.scopes.bot,
		[...used].sort((a, b) => (a < b ? -1 : 1)),
	)
})

void test("a manifest leaves out what the host does not use", () => {
	const manifest = channelAppManifest("slack", {
		name: "Release bot",
		eventsUrl,
		features: { shared: false, files: false, actions: false },
	})
	const body = JSON.parse(manifest?.body ?? "{}")
	assert.deepEqual(body.oauth_config.scopes.bot, ["chat:write", "im:history"])
	assert.deepEqual(body.settings.event_subscriptions.bot_events, ["message.im"])
	assert.equal("interactivity" in body.settings, false)
})

void test("a manifest refuses a name or address the vendor would not take", () => {
	assert.throws(
		() => channelAppManifest("slack", { name: "x".repeat(36), eventsUrl }),
		/1 to 35 characters/,
	)
	assert.throws(() => channelAppManifest("slack", { name: " ", eventsUrl }), /1 to 35/)
	for (const address of [
		"http://agents.example/events",
		"https://user:pw@agents.example/",
		"relative",
	]) {
		assert.throws(
			() => channelAppManifest("slack", { name: "Bot", eventsUrl: address }),
			/plain HTTPS URL/,
		)
	}
})

void test("only a vendor that creates apps from a manifest has one", () => {
	for (const id of Object.keys(channels)) {
		const manifest = channelAppManifest(id, { name: "Bot", eventsUrl })
		assert.equal(manifest !== null, id === "slack", id)
	}
	assert.equal(channelAppManifest("unknown", { name: "Bot", eventsUrl }), null)
})

void test("every catalog channel has setup instructions with its events address", () => {
	for (const id of Object.keys(channels)) {
		assert.ok(webhooks[id], id)
		const steps = setupSteps(id, { url: eventsUrl })
		assert.ok(steps.length > 0, id)
		assert.ok(
			steps.some((step) => step.includes(eventsUrl)),
			`${id} names the events address`,
		)
		assert.ok(!steps.some((step) => step.includes("{events_url}")), id)
	}
	const slack = setupSteps("slack", { url: eventsUrl }).join("\n")
	assert.match(slack, /Messages Tab/)
	assert.match(slack, /Interactivity/)
	const discord = setupSteps("discord", { url: eventsUrl }).join("\n")
	assert.match(discord, /Interactions Endpoint URL/)
	assert.match(discord, /User Install/)
})

const registered = "https://agents.example/channels/events"

// Each row registers the address with the bot credential alone, as the vendor documents.
// https://docs.discord.com/developers/resources/application#edit-current-application
// https://developers.line.biz/en/reference/messaging-api/#set-webhook-endpoint-url
// https://developers.viber.com/docs/api/rest-bot-api/#setting-a-webhook
// https://core.telegram.org/bots/api#setwebhook
const registrations = [
	{
		source: "discord",
		settings: { host_url: "https://agents.example", host_version: "1.0" },
		method: "PATCH",
		url: "https://discord.com/api/v10/applications/@me",
		credential: "bot_token",
		body: { interactions_endpoint_url: registered },
		receipt: { id: "1234567890123456789", interactions_endpoint_url: registered },
		// The application's interactions_endpoint_url is nullable, and null clears it.
		// https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json
		removal: { method: "PATCH", body: { interactions_endpoint_url: null } },
	},
	{
		source: "line",
		method: "PUT",
		url: "https://api.line.me/v2/bot/channel/webhook/endpoint",
		credential: "channel_access_token",
		body: { endpoint: registered },
		receipt: {},
	},
	{
		source: "viber",
		method: "POST",
		url: "https://chatapi.viber.com/pa/set_webhook",
		credential: "bot_token",
		body: { url: registered, send_name: true, send_photo: false },
		receipt: { status: 0, status_message: "ok" },
		refused: { status: 1, status_message: "invalidUrl" },
		// https://developers.viber.com/docs/api/rest-bot-api/#removing-your-webhook
		removal: {
			method: "POST",
			body: { url: "" },
			refused: { status: 2, status_message: "invalidAuthToken" },
		},
	},
]

for (const row of registrations) {
	void test(`${row.source} registers its events address with the bot credential`, async () => {
		const prepared = subscribeRequest(row.source, {
			url: registered,
			events: [],
			...(row.settings === undefined ? {} : { settings: row.settings }),
		})
		assert.equal(prepared.credential, row.credential)
		assert.equal(prepared.secret, "held")
		assert.equal(prepared.request.method, row.method)
		assert.equal(prepared.request.url, row.url)
		assert.deepEqual(JSON.parse(await prepared.request.text()), row.body)
		const read = (body) =>
			readSubscription(row.source, Response.json(body), { expectedCallbackUrl: registered })
		assert.ok(await read(row.receipt), row.source)
		if (row.refused !== undefined) {
			await assert.rejects(read(row.refused), /Invalid subscription response/)
		}
		if (row.source === "discord") {
			await assert.rejects(
				read({ ...row.receipt, interactions_endpoint_url: "https://elsewhere.example/" }),
				/Invalid subscription response/,
			)
		}
		const binding = { id: null, url: registered, events: [], inputs: {} }
		const removal = unsubscribeRequest(row.source, binding)
		assert.equal(subscriptionSetup(row.source)?.canRemove, row.removal !== undefined)
		if (row.removal === undefined) {
			// LINE takes only an HTTPS endpoint and has no request that clears it.
			assert.equal(removal, null)
		} else {
			assert.ok(removal)
			assert.equal(removal.method, row.removal.method)
			assert.equal(removal.url, row.url)
			assert.deepEqual(JSON.parse(await removal.text()), row.removal.body)
			const ok = { status: 0, status_message: "ok" }
			assert.equal(await readUnsubscribe(row.source, Response.json(ok)), true)
			if (row.removal.refused !== undefined) {
				assert.equal(await readUnsubscribe(row.source, Response.json(row.removal.refused)), false)
			}
		}
	})
}

void test("a registration asks only for the settings its own requests use", () => {
	// Viber needs a sender name on every message it sends, not to set its webhook.
	// https://developers.viber.com/docs/api/rest-bot-api/#setting-a-webhook
	assert.deepEqual(subscriptionSetup("viber")?.settings, [])
	assert.deepEqual(
		subscriptionSetup("clickfunnels")?.settings.map(({ id }) => id),
		["subdomain"],
	)
})

// What each channel still needs once the host has registered its events address itself.
// https://docs.discord.com/developers/interactions/application-commands
// https://developers.line.biz/en/reference/messaging-api/#set-webhook-endpoint-url
// https://core.telegram.org/bots/features#privacy-mode
const afterRegistration = {
	discord: [/^Register a command/u, /^Install the app to a server/u, /User Install/u],
	line: [/^On the channel's Messaging API tab, turn on Use webhook\./u],
	telegram: [/^For a group, add the bot to it\./u],
	viber: [],
	agentmail: [],
	linq: [],
	github: [],
}

void test("a registered channel keeps only the vendor steps registration does not do", () => {
	for (const id of Object.keys(channels)) {
		const manual = channelSetupSteps(id, { registered: false, url: eventsUrl })
		assert.deepEqual(manual, setupSteps(id, { url: eventsUrl }), id)
		const registeredSteps = channelSetupSteps(id, { registered: true, url: eventsUrl })
		assert.ok(
			registeredSteps.every((step) => manual.includes(step)),
			`${id} keeps a subset of its steps`,
		)
		assert.ok(!registeredSteps.some((step) => step.includes(eventsUrl)), id)
		const expected = Object.hasOwn(afterRegistration, id) ? afterRegistration[id] : []
		assert.equal(registeredSteps.length, expected.length, id)
		expected.forEach((pattern, index) => assert.match(registeredSteps[index] ?? "", pattern, id))
		if (subscriptionSetup(id) === null) {
			assert.deepEqual(registeredSteps, [], `${id} has no registration`)
		}
	}
	assert.deepEqual(
		Object.keys(afterRegistration).sort(),
		Object.keys(channels)
			.filter((id) => subscriptionSetup(id) !== null)
			.sort(),
	)
})

void test("channel steps keep the events placeholder until the host gives its address", () => {
	const steps = channelSetupSteps("telegram", { registered: false })
	assert.ok(steps.some((step) => step.includes("{events_url}")))
	assert.deepEqual(channelSetupSteps("stripe", { registered: false }), [])
	assert.deepEqual(channelSetupSteps("__proto__", { registered: true }), [])
	assert.deepEqual(
		setupSteps("discord", { url: eventsUrl, registered: true }),
		channelSetupSteps("discord", { registered: true, url: eventsUrl }),
	)
})
