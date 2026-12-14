import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { validateReference } from "../scripts/catalog-yaml.mjs"
import { channels } from "@checkfu/integrations/channels"
import {
	channelActionLimits,
	channelActionRequest,
	channelActionUpdateRequest,
	readChannelAction,
	readChannelActionUpdate,
	receiveChannelDeliveries,
} from "@checkfu/integrations/channel-messages"
import {
	channelSigningKeys,
	signedChannelDelivery,
	signedRequest,
} from "@checkfu/integrations/testing"

const nowMs = Date.parse("2026-12-12T00:00:00Z")
const encoder = new TextEncoder()
const decoder = new TextDecoder()
/** @type {import("@checkfu/integrations/channel-messages").ChannelActionMessage} */
const approval = {
	text: "Deploy the release?",
	actions: [
		{ id: "approve:run_01", label: "Approve", style: "primary" },
		{ id: "deny:run_01", label: "Deny", style: "danger" },
	],
}
const jsonOf = async (request) => JSON.parse(await request.text())

// What each vendor documents for a message with buttons, and the receipt that names it.
// https://docs.slack.dev/reference/block-kit/block-elements/button-element
// https://core.telegram.org/bots/api#inlinekeyboardmarkup
// https://docs.discord.com/developers/components/reference#button
// https://learn.microsoft.com/en-us/microsoftteams/platform/task-modules-and-cards/cards/cards-actions
// https://developers.google.com/workspace/chat/api/reference/rest/v1/cards#buttonlist
// https://developers.line.biz/en/reference/messaging-api/#buttons
// https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/interactive-reply-buttons-messages
// https://developers.facebook.com/docs/messenger-platform/send-messages/buttons
// https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api/button-template
const posts = [
	{
		source: "slack",
		address: { space: "D0CA6", thread: "1548261231.000200" },
		url: "https://slack.com/api/chat.postMessage",
		credential: "bot_token",
		body: {
			unfurl_links: false,
			unfurl_media: false,
			channel: "D0CA6",
			thread_ts: "1548261231.000200",
			text: "Deploy the release?",
			blocks: [
				{ type: "section", text: { type: "plain_text", text: "Deploy the release?" } },
				{
					type: "actions",
					elements: [
						{
							type: "button",
							text: { type: "plain_text", text: "Approve" },
							action_id: "approve:run_01",
							value: "approve:run_01",
							style: "primary",
						},
						{
							type: "button",
							text: { type: "plain_text", text: "Deny" },
							action_id: "deny:run_01",
							value: "deny:run_01",
							style: "danger",
						},
					],
				},
			],
		},
		receipt: { ok: true, channel: "D0CA6", ts: "1548261299.000300" },
		id: "1548261299.000300",
		update: {
			url: "https://slack.com/api/chat.update",
			body: { blocks: [], channel: "D0CA6", ts: "1548261299.000300", text: "Approved" },
			ok: { ok: true },
		},
	},
	{
		source: "telegram",
		address: { space: "1111111", thread: null },
		url: "https://api.telegram.org/sendMessage",
		credential: "bot_token",
		body: {
			chat_id: "1111111",
			text: "Deploy the release?",
			reply_markup: {
				inline_keyboard: [
					[{ text: "Approve", callback_data: "approve:run_01" }],
					[{ text: "Deny", callback_data: "deny:run_01" }],
				],
			},
		},
		receipt: { ok: true, result: { message_id: 1366, chat: { id: 1_111_111 } } },
		id: "1366",
		update: {
			url: "https://api.telegram.org/editMessageText",
			body: { chat_id: "1111111", message_id: "1366", text: "Approved" },
			ok: { ok: true, result: { message_id: 1366 } },
		},
	},
	{
		source: "discord",
		settings: { host_url: "https://agents.example", host_version: "1.0" },
		address: { space: "222", thread: "aW50ZXJhY3Rpb246dG9rZW4", route: "111" },
		url: "https://discord.com/api/v10/webhooks/111/aW50ZXJhY3Rpb246dG9rZW4?wait=true",
		credential: "bot_token",
		body: {
			allowed_mentions: { parse: [] },
			content: "Deploy the release?",
			components: [
				{
					type: 1,
					components: [
						{ type: 2, label: "Approve", custom_id: "approve:run_01", style: 1 },
						{ type: 2, label: "Deny", custom_id: "deny:run_01", style: 4 },
					],
				},
			],
		},
		receipt: { id: "333", channel_id: "222" },
		id: "333",
		update: {
			url: "https://discord.com/api/v10/webhooks/111/aW50ZXJhY3Rpb246dG9rZW4/messages/@original",
			method: "PATCH",
			body: { components: [], allowed_mentions: { parse: [] }, content: "Approved" },
			ok: { id: "333" },
		},
	},
	{
		source: "microsoft-teams",
		address: {
			space: "a:1fixture",
			thread: null,
			route: "account_fixture_1",
			base: "https://smba.trafficmanager.net/fixture",
		},
		url: "https://smba.trafficmanager.net/fixture/v3/conversations/a%3A1fixture/activities",
		credential: "bot",
		body: {
			type: "message",
			attachments: [
				{
					contentType: "application/vnd.microsoft.card.adaptive",
					content: {
						type: "AdaptiveCard",
						version: "1.4",
						body: [{ type: "TextBlock", text: "Deploy the release?", wrap: true }],
						actions: [
							{
								type: "Action.Submit",
								title: "Approve",
								data: { action: "approve:run_01" },
								style: "positive",
							},
							{
								type: "Action.Submit",
								title: "Deny",
								data: { action: "deny:run_01" },
								style: "destructive",
							},
						],
					},
				},
			],
		},
		receipt: { id: "1:card" },
		id: "1:card",
		update: {
			url: "https://smba.trafficmanager.net/fixture/v3/conversations/a%3A1fixture/activities/1%3Acard",
			method: "PUT",
			body: { type: "message", text: "Approved" },
			ok: { id: "1:card" },
		},
	},
	{
		source: "google-chat",
		address: { space: "AAAA", thread: "spaces/AAAA/threads/TTTT" },
		url: "https://chat.googleapis.com/v1/spaces/AAAA/messages?messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD",
		credential: "service_account",
		body: {
			text: "Deploy the release?",
			thread: { name: "spaces/AAAA/threads/TTTT" },
			cardsV2: [
				{
					cardId: "actions",
					card: {
						sections: [
							{
								widgets: [
									{
										buttonList: {
											buttons: [
												{
													text: "Approve",
													onClick: {
														action: {
															function: "action",
															parameters: [{ key: "id", value: "approve:run_01" }],
														},
													},
													type: "FILLED",
												},
												{
													text: "Deny",
													onClick: {
														action: {
															function: "action",
															parameters: [{ key: "id", value: "deny:run_01" }],
														},
													},
													type: "FILLED",
													color: { red: 0.8, green: 0.1, blue: 0.1, alpha: 1 },
												},
											],
										},
									},
								],
							},
						],
					},
				},
			],
		},
		receipt: { name: "spaces/AAAA/messages/BBBB.BBBB" },
		id: "BBBB.BBBB",
		update: {
			url: "https://chat.googleapis.com/v1/spaces/AAAA/messages/BBBB.BBBB?updateMask=text%2CcardsV2",
			method: "PATCH",
			body: { cardsV2: [], text: "Approved" },
			ok: { name: "spaces/AAAA/messages/BBBB.BBBB" },
		},
	},
	{
		source: "line",
		address: { space: "U4af4980629", thread: null },
		url: "https://api.line.me/v2/bot/message/push",
		credential: "channel_access_token",
		body: {
			to: "U4af4980629",
			messages: [
				{
					type: "template",
					altText: "Deploy the release?",
					template: {
						type: "buttons",
						text: "Deploy the release?",
						actions: [
							{ type: "postback", label: "Approve", data: "approve:run_01" },
							{ type: "postback", label: "Deny", data: "deny:run_01" },
						],
					},
				},
			],
		},
		receipt: { sentMessages: [{ id: "461230966842064897", quoteToken: "IStG5h1Tz" }] },
		id: "461230966842064897",
	},
	{
		source: "whatsapp",
		address: { space: "US.13491208655302741918", thread: null, route: "106540352242922" },
		url: "https://graph.facebook.com/v27.0/106540352242922/messages",
		credential: "access_token",
		body: {
			messaging_product: "whatsapp",
			recipient_type: "individual",
			type: "interactive",
			recipient: "US.13491208655302741918",
			interactive: {
				body: { text: "Deploy the release?" },
				action: {
					buttons: [
						{ type: "reply", reply: { id: "approve:run_01", title: "Approve" } },
						{ type: "reply", reply: { id: "deny:run_01", title: "Deny" } },
					],
				},
			},
		},
		receipt: { messaging_product: "whatsapp", messages: [{ id: "wamid.buttons" }] },
		id: "wamid.buttons",
	},
	{
		source: "facebook-messenger",
		address: { space: "12446668880", thread: null },
		url: "https://graph.facebook.com/v27.0/me/messages",
		credential: "page_access_token",
		body: {
			messaging_type: "RESPONSE",
			recipient: { id: "12446668880" },
			message: {
				attachment: {
					type: "template",
					payload: {
						template_type: "button",
						text: "Deploy the release?",
						buttons: [
							{ type: "postback", title: "Approve", payload: "approve:run_01" },
							{ type: "postback", title: "Deny", payload: "deny:run_01" },
						],
					},
				},
			},
		},
		receipt: { recipient_id: "12446668880", message_id: "m_buttons" },
		id: "m_buttons",
	},
	{
		source: "instagram",
		address: { space: "1254477777772919", thread: null, route: "17841405309211844" },
		url: "https://graph.instagram.com/v27.0/17841405309211844/messages",
		credential: "access_token",
		body: {
			recipient: { id: "1254477777772919" },
			message: {
				attachment: {
					type: "template",
					payload: {
						template_type: "button",
						text: "Deploy the release?",
						buttons: [
							{ type: "postback", title: "Approve", payload: "approve:run_01" },
							{ type: "postback", title: "Deny", payload: "deny:run_01" },
						],
					},
				},
			},
		},
		receipt: { recipient_id: "1254477777772919", message_id: "mid_buttons" },
		id: "mid_buttons",
	},
]

for (const row of posts) {
	void test(`${row.source} posts buttons as the vendor documents and reads the message id`, async () => {
		const settings = row.settings ?? {}
		const prepared = channelActionRequest(row.source, row.address, approval, undefined, {
			settings,
		})
		assert.equal(prepared.credential, row.credential)
		assert.equal(prepared.request.method, "POST")
		assert.equal(prepared.request.url, row.url)
		assert.equal(prepared.request.redirect, "manual")
		assert.equal(prepared.request.headers.get("content-type"), "application/json")
		assert.deepEqual(await jsonOf(prepared.request), row.body)
		assert.deepEqual(await readChannelAction(row.source, Response.json(row.receipt)), {
			ok: true,
			id: row.id,
		})
		assert.deepEqual(await readChannelAction(row.source, Response.json({}, { status: 500 })), {
			ok: false,
			id: null,
		})
		const update = channelActionUpdateRequest(row.source, row.address, row.id, "Approved", {
			settings,
		})
		if (row.update === undefined) {
			assert.equal(update, null)
			assert.equal(channelActionLimits(row.source)?.update, false)
			return
		}
		assert.ok(update)
		assert.equal(update.request.method, row.update.method ?? "POST")
		assert.equal(update.request.url, row.update.url)
		assert.deepEqual(await jsonOf(update.request), row.update.body)
		assert.equal(await readChannelActionUpdate(row.source, Response.json(row.update.ok)), true)
		assert.equal(
			await readChannelActionUpdate(row.source, Response.json({}, { status: 404 })),
			false,
		)
	})
}

void test("the catalog says which channels take buttons, with the limits they are checked against", () => {
	const withActions = Object.entries(channels)
		.filter(([, entry]) => /** @type {any} */ (entry).surface?.actions !== undefined)
		.map(([id]) => id)
		.sort()
	assert.deepEqual(withActions, posts.map(({ source }) => source).sort())
	for (const id of Object.keys(channels)) {
		assert.equal(channelActionLimits(id) !== null, withActions.includes(id), id)
	}
	assert.deepEqual(channelActionLimits("slack"), {
		maxActions: 25,
		maxLabel: 75,
		maxId: 255,
		maxText: 3000,
		update: true,
	})
	assert.deepEqual(channelActionLimits("telegram"), {
		maxActions: 10,
		maxLabel: 64,
		maxId: 64,
		maxText: 4096,
		update: true,
	})
	assert.equal(channelActionLimits("whatsapp")?.maxActions, 3)
	assert.equal(channelActionLimits("line")?.maxText, 160)
	for (const id of ["agentmail", "github", "linear", "linq", "viber"]) {
		assert.equal(channelActionLimits(id), null, id)
		assert.throws(
			() => channelActionRequest(id, { space: "space", thread: null }, approval),
			/cannot send buttons/,
		)
	}
})

void test("ids, labels, counts and text past the channel's limits are refused, never shortened", () => {
	const telegram = { space: "1111111", thread: null }
	const one = (action, text = "Go?") =>
		channelActionRequest("telegram", telegram, { text, actions: [action] })
	assert.ok(one({ id: "x".repeat(64), label: "Go" }))
	assert.throws(() => one({ id: "x".repeat(65), label: "Go" }), /at most 64 bytes/)
	assert.throws(() => one({ id: "é".repeat(33), label: "Go" }), /at most 64 bytes/)
	assert.throws(() => one({ id: "", label: "Go" }), /action id/)
	assert.throws(() => one({ id: "a\nb", label: "Go" }), /control characters/)
	assert.throws(() => one({ id: "\uD800", label: "Go" }), /at most 64 bytes/)
	assert.throws(() => one({ id: "a", label: "x".repeat(65) }), /at most 64 characters/)
	assert.throws(() => one({ id: "a", label: " " }), /action label/)
	assert.throws(() => one({ id: "a", label: "Go", style: "success" }), /style/)
	assert.throws(() => one({ id: "a", label: "Go" }, ""), /1 to 4096 characters/)
	assert.throws(
		() =>
			channelActionRequest("telegram", telegram, {
				text: "Go?",
				actions: [
					{ id: "a", label: "A" },
					{ id: "a", label: "B" },
				],
			}),
		/distinct/,
	)
	assert.throws(
		() => channelActionRequest("telegram", telegram, { text: "Go?", actions: [] }),
		/at least one/,
	)
	const four = Array.from({ length: 4 }, (_, index) => ({ id: `a${index}`, label: "Go" }))
	assert.throws(
		() =>
			channelActionRequest(
				"whatsapp",
				{ space: "US.1", thread: null, route: "106540352242922" },
				{ text: "Go?", actions: four },
			),
		/at most 3 actions/,
	)
	assert.throws(
		() =>
			channelActionRequest(
				"line",
				{ space: "U1", thread: null },
				{ text: "x".repeat(161), actions: [{ id: "a", label: "Go" }] },
			),
		/1 to 160 characters/,
	)
	assert.throws(
		() =>
			channelActionUpdateRequest("google-chat", { space: "AAAA", thread: null }, "../1", "Done"),
		/Invalid channel message/,
	)
})

const slackSecret = "8f742231b10e8888abcd99yyyzzz85a5"
// The shape of Slack's block_actions payload, from its interactivity reference.
// https://docs.slack.dev/reference/interaction-payloads/block_actions-payload
const slackPress = (channel = { id: "D0CA6", name: "directmessage" }) => ({
	type: "block_actions",
	user: { id: "U0CA5", username: "Amy McGee", team_id: "T0CAG" },
	api_app_id: "A0CA5",
	token: "Shh_its_a_seekrit",
	container: {
		type: "message",
		message_ts: "1548261231.000200",
		channel_id: channel.id,
		is_ephemeral: false,
	},
	trigger_id: "12321423423.333649436676.d8c1bb837935619ccad0f624c448ffb3",
	team: { id: "T0CAG", domain: "acme-creamery" },
	channel,
	message: { type: "message", ts: "1548261231.000200", thread_ts: "1548261200.000100" },
	actions: [
		{
			action_id: "approve:run_01",
			block_id: "=qXel",
			text: { type: "plain_text", text: "Approve" },
			value: "approve:run_01",
			type: "button",
			action_ts: "1548426417.840180",
		},
	],
})
const slackRequest = (payload, secret = slackSecret) =>
	signedRequest("slack", `payload=${encodeURIComponent(JSON.stringify(payload))}`, secret, {
		nowMs,
	})

void test("a Slack button press is read from the signed interactivity form", async () => {
	const deliveries = await receiveChannelDeliveries(
		"slack",
		await slackRequest(slackPress()),
		slackSecret,
		{ nowMs },
	)
	assert.deepEqual(deliveries, [
		{
			proof: "signature",
			account: "T0CAG",
			messages: [],
			actions: [
				{
					id: "D0CA6:1548426417.840180",
					kind: "direct",
					space: "D0CA6",
					thread: "1548261200.000100",
					sender: "U0CA5",
					action: "approve:run_01",
					message: "1548261231.000200",
				},
			],
		},
	])
	const shared = await receiveChannelDeliveries(
		"slack",
		await slackRequest(slackPress({ id: "C0CA6", name: "deploys" })),
		slackSecret,
		{ nowMs },
	)
	assert.equal(shared?.[0]?.actions?.[0]?.kind, "shared")
	// A channel anyone can name "directmessage" is still a channel.
	const named = await receiveChannelDeliveries(
		"slack",
		await slackRequest(slackPress({ id: "C0CA6", name: "directmessage" })),
		slackSecret,
		{ nowMs },
	)
	assert.equal(named?.[0]?.actions?.[0]?.kind, "shared")
	assert.equal(
		await receiveChannelDeliveries(
			"slack",
			await slackRequest(slackPress(), "another-signing-secret"),
			slackSecret,
			{ nowMs },
		),
		null,
	)
	const changed = await slackRequest(slackPress())
	const forged = {
		...changed,
		body: encoder.encode(decoder.decode(changed.body).replace("approve%3Arun_01", "deny%3Arun_01")),
	}
	assert.equal(await receiveChannelDeliveries("slack", forged, slackSecret, { nowMs }), null)
})

void test("a Telegram callback query is read with the body that answers it", async () => {
	// https://core.telegram.org/bots/api#callbackquery
	const update = {
		update_id: 10_001,
		callback_query: {
			id: "4382bfdwdsb323b2d9",
			from: { id: 1_111_111, is_bot: false, first_name: "Test" },
			message: { message_id: 1366, chat: { id: 1_111_111, type: "private" }, date: 1_441_645_532 },
			chat_instance: "-7356212281430221453",
			data: "approve:run_01",
		},
	}
	const request = {
		body: encoder.encode(JSON.stringify(update)),
		headers: new Headers({ "X-Telegram-Bot-Api-Secret-Token": "receiver_fixture_token" }),
	}
	const deliveries = await receiveChannelDeliveries("telegram", request, "receiver_fixture_token")
	assert.deepEqual(deliveries?.[0]?.actions, [
		{
			id: "4382bfdwdsb323b2d9",
			kind: "direct",
			space: "1111111",
			thread: null,
			sender: "1111111",
			action: "approve:run_01",
			message: "1366",
			acknowledgement: '{"method":"answerCallbackQuery","callback_query_id":"4382bfdwdsb323b2d9"}',
		},
	])
	assert.equal(deliveries?.[0]?.proof, "shared_token")
	assert.equal(await receiveChannelDeliveries("telegram", request, "another_token"), null)
})

void test("LINE, WhatsApp, Messenger and Instagram presses are read from their signed batches", async () => {
	const line = {
		destination: "U8e742f61d673b39c7fff3cecb7536ef0",
		events: [
			{
				type: "postback",
				mode: "active",
				timestamp: 1_796_688_000_000,
				source: { type: "user", userId: "U4af4980629" },
				webhookEventId: "01FZ74A0TDDPYRVKNK77XKC3ZR",
				deliveryContext: { isRedelivery: false },
				replyToken: "b60d432864f44d079f6d8efe86cf404b",
				postback: { data: "approve:run_01" },
			},
		],
	}
	const lineSecret = "8c570fa6dd201bb328f1c1eac23a96d8"
	assert.deepEqual(
		await receiveChannelDeliveries(
			"line",
			await signedRequest("line", JSON.stringify(line), lineSecret),
			lineSecret,
		),
		[
			{
				proof: "signature",
				account: "U8e742f61d673b39c7fff3cecb7536ef0",
				messages: [],
				actions: [
					{
						id: "01FZ74A0TDDPYRVKNK77XKC3ZR",
						kind: "direct",
						space: "U4af4980629",
						thread: null,
						sender: "U4af4980629",
						action: "approve:run_01",
						message: null,
					},
				],
			},
		],
	)

	const whatsapp = {
		object: "whatsapp_business_account",
		entry: [
			{
				id: "100000000000000",
				changes: [
					{
						field: "messages",
						value: {
							messaging_product: "whatsapp",
							metadata: { phone_number_id: "106540352242922" },
							messages: [
								{
									from_user_id: "US.13491208655302741918",
									id: "wamid.press",
									timestamp: "1796688000",
									type: "interactive",
									context: { from: "15550000000", id: "wamid.buttons" },
									interactive: {
										type: "button_reply",
										button_reply: { id: "approve:run_01", title: "Approve" },
									},
								},
							],
						},
					},
				],
			},
		],
	}
	const appSecret = "fixture-meta-app-key"
	const pressed = await receiveChannelDeliveries(
		"whatsapp",
		await signedRequest("whatsapp", JSON.stringify(whatsapp), appSecret),
		appSecret,
	)
	assert.deepEqual(pressed, [
		{
			proof: "signature",
			account: "106540352242922",
			messages: [],
			actions: [
				{
					id: "wamid.press",
					kind: "direct",
					space: "US.13491208655302741918",
					thread: null,
					sender: "US.13491208655302741918",
					action: "approve:run_01",
					message: "wamid.buttons",
				},
			],
		},
	])

	for (const [
		source,
		object,
		page,
	] of /** @type {Array<["facebook-messenger" | "instagram", string, string]>} */ ([
		["facebook-messenger", "page", "13335557779"],
		["instagram", "instagram", "17841405309211844"],
	])) {
		const envelope = {
			object,
			entry: [
				{
					id: page,
					time: 1_796_688_000_000,
					messaging: [
						{
							sender: { id: "12446668880" },
							recipient: { id: page },
							timestamp: 1_796_688_000_000,
							postback: { title: "Approve", payload: "approve:run_01", mid: "m_postback" },
						},
					],
				},
			],
		}
		const signed = await signedRequest(source, JSON.stringify(envelope), appSecret)
		assert.deepEqual(
			await receiveChannelDeliveries(source, signed, appSecret),
			[
				{
					proof: "signature",
					account: page,
					messages: [],
					actions: [
						{
							id: "12446668880:1796688000000",
							kind: "direct",
							space: "12446668880",
							thread: null,
							sender: "12446668880",
							action: "approve:run_01",
							message: null,
						},
					],
				},
			],
			source,
		)
		assert.equal(await receiveChannelDeliveries(source, signed, "another-app-key"), null)
	}
})

void test("a Teams card submit and a Google Chat card click are read under the vendor's token", async () => {
	for (const [
		id,
		audience,
		change,
		expected,
	] of /** @type {Array<[string, string, (body: any) => any, (body: any) => any]>} */ ([
		[
			"microsoft-teams",
			"0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
			(body) => {
				delete body.text
				return { ...body, id: "1:press", replyToId: "1:card", value: { action: "approve:run_01" } }
			},
			(body) => ({
				id: "1:press",
				kind: "direct",
				space: body.conversation.id,
				thread: null,
				sender: body.from.id,
				action: "approve:run_01",
				message: "1:card",
				route: body.channelData.tenant.id,
				base: body.serviceUrl.replace(/\/+$/u, ""),
			}),
		],
		[
			"google-chat",
			"1234567890",
			(body) => ({
				...body,
				type: "CARD_CLICKED",
				eventTime: "2026-12-12T00:00:00.000Z",
				user: { name: "users/1234", type: "HUMAN" },
				message: { ...body.message, name: `${body.space.name}/messages/BBBB.BBBB` },
				common: { invokedFunction: "action", parameters: { id: "approve:run_01" } },
			}),
			(body) => ({
				id: `${body.space.name}/messages/BBBB.BBBB:2026-12-12T00:00:00.000Z`,
				kind: "direct",
				space: body.space.name.slice("spaces/".length),
				thread: body.message.thread?.name ?? null,
				sender: "users/1234",
				action: "approve:run_01",
				message: "BBBB.BBBB",
				acknowledgement: "{}",
			}),
		],
	])) {
		const keys = await channelSigningKeys(id, { nowMs })
		assert.ok(keys)
		const built = await signedChannelDelivery(id, { text: "Hello", kind: "direct" }, "", {
			nowMs,
			jwt: { keys, audience },
		})
		assert.equal(built.ok, true, id)
		const body = change(JSON.parse(decoder.decode(await built.request.arrayBuffer())))
		const request = { body: encoder.encode(JSON.stringify(body)), headers: built.request.headers }
		const deliveries = await receiveChannelDeliveries(id, request, [], {
			nowMs,
			jwt: { audience, keySet: keys.keySet },
		})
		assert.equal(deliveries?.[0]?.proof, "jwt", id)
		assert.deepEqual(deliveries?.[0]?.messages, [], id)
		assert.deepEqual(deliveries?.[0]?.actions, [expected(body)], id)
		const bare = new Headers(request.headers)
		bare.delete("authorization")
		assert.equal(
			await receiveChannelDeliveries(id, { body: request.body, headers: bare }, [], {
				nowMs,
				jwt: { audience, keySet: keys.keySet },
			}),
			null,
			id,
		)
	}
})

void test("a Discord button press is read from the signed interaction with its acknowledgement", async () => {
	const { generateKeyPairSync, sign } = await import("node:crypto")
	const { receiveDiscordInteraction } = await import("@checkfu/integrations/channels")
	const pair = generateKeyPairSync("ed25519")
	const publicKey = Buffer.from(pair.publicKey.export({ format: "jwk" }).x, "base64url").toString(
		"hex",
	)
	const signed = (payload, timestamp = String(nowMs / 1000)) => {
		const body = Buffer.from(JSON.stringify(payload))
		const signature = sign(null, Buffer.concat([Buffer.from(timestamp), body]), pair.privateKey)
		return {
			body,
			headers: new Headers({
				"x-signature-ed25519": signature.toString("hex"),
				"x-signature-timestamp": timestamp,
			}),
		}
	}
	// A MESSAGE_COMPONENT interaction for a button, as the interactions reference describes it.
	// https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-object
	const press = {
		type: 3,
		id: "1144",
		application_id: "111",
		channel_id: "222",
		guild_id: "999",
		context: 0,
		token: "aW50ZXJhY3Rpb246cHJlc3M",
		member: { user: { id: "555" } },
		message: { id: "333" },
		data: { component_type: 2, custom_id: "approve:run_01" },
	}
	assert.deepEqual(await receiveDiscordInteraction(signed(press), publicKey, nowMs), {
		kind: "action",
		action: {
			id: "1144",
			kind: "shared",
			space: "222",
			thread: "aW50ZXJhY3Rpb246cHJlc3M",
			sender: "555",
			action: "approve:run_01",
			message: "333",
			route: "111",
			acknowledgement: '{"type":6}',
		},
	})
	const direct = { ...press, context: 1, user: { id: "556" } }
	delete direct.member
	delete direct.guild_id
	const read = await receiveDiscordInteraction(signed(direct), publicKey, nowMs)
	assert.equal(read?.kind === "action" && read.action.kind, "direct")
	assert.equal(read?.kind === "action" && read.action.sender, "556")
	const select = { ...press, data: { component_type: 3, custom_id: "pick", values: ["a"] } }
	assert.deepEqual(await receiveDiscordInteraction(signed(select), publicKey, nowMs), {
		kind: "ignored",
	})
	const forged = signed(press)
	forged.body = Buffer.from(
		JSON.stringify({ ...press, data: { ...press.data, custom_id: "deny" } }),
	)
	assert.equal(await receiveDiscordInteraction(forged, publicKey, nowMs), null)
})

void test("a definition names the pressed message and fixes the space starts it reads", () => {
	const definition = (id) =>
		parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8"))
	const refused = (id, change, pattern) => {
		const { reference } = definition(id)
		change(reference.surfaces.channel)
		assert.throws(() => validateReference(reference, "services"), pattern)
	}
	for (const id of ["discord", "line", "slack"]) {
		assert.doesNotThrow(() => validateReference(definition(id).reference, "services"), id)
	}
	refused(
		"discord",
		(channel) => (channel.actions.update.request = "PATCH /api/v10/channels/{address.space}"),
		/update/u,
	)
	refused(
		"slack",
		(channel) => (channel.actions.receive[0].space_starts_with = "{body.x}"),
		/press rule/u,
	)
	refused("line", (channel) => (channel.typing.space_starts_with = ""), /space_starts_with/u)
	refused("line", (channel) => (channel.reply.space_starts_with = "U"), /reply\.space_starts_with/u)
})
