import assert from "node:assert/strict"
import { test } from "node:test"
import { signedRequest } from "@checkfu/integrations/testing"
import line from "@checkfu/integrations/services/line"
import * as channelMessages from "@checkfu/integrations/channel-messages"
const {
	receiveChannel,
	channelReplyRequest,
	readChannelReply,
	splitText,
	channelTypingRequest,
	readChannelTyping,
} = channelMessages

// Message fields from Telegram's webhook examples. The transport token is a fixture.
// https://core.telegram.org/bots/webhooks#testing-your-bot-with-updates
// https://core.telegram.org/bots/api#sendmessage
const secret = "receiver_fixture_token"
const direct = {
	update_id: 10_000,
	message: {
		message_id: 1365,
		from: { id: 1_111_111 },
		chat: { id: 1_111_111, type: "private" },
		text: "/start",
	},
}
const transport = (payload, token) => ({
	body: Buffer.from(JSON.stringify(payload)),
	headers: new Headers({ "X-Telegram-Bot-Api-Secret-Token": token }),
})

void test("signed channel batches map each message under its own authenticated account", async () => {
	const { receiveChannelDeliveries } = channelMessages
	const source = /** @type {any} */ (structuredClone(line))
	source.surfaces.channel = { protocol: "catalog", maxReplyCharacters: 5000 }
	source.reference.surfaces.events.event_account = "{event.account}"
	const item = (account, id, userId) => ({
		type: "message",
		mode: "active",
		webhookEventId: id,
		account,
		source: { type: "user", userId },
		message: { type: "text", id, text: id },
	})
	const envelope = {
		events: [
			item("bot_one", "message_one", "user_one"),
			{ type: "follow", webhookEventId: "ignored" },
			item("bot_two", "message_two", "user_two"),
		],
	}
	const signed = () => signedRequest("line", JSON.stringify(envelope), secret)
	const request = await signed()
	assert.deepEqual(await receiveChannelDeliveries(source, request, secret), [
		{
			proof: "signature",
			account: "bot_one",
			messages: [
				{
					kind: "direct",
					space: "user_one",
					thread: null,
					id: "message_one",
					sender: "user_one",
					text: "message_one",
				},
			],
		},
		{ proof: "signature", messages: [] },
		{
			proof: "signature",
			account: "bot_two",
			messages: [
				{
					kind: "direct",
					space: "user_two",
					thread: null,
					id: "message_two",
					sender: "user_two",
					text: "message_two",
				},
			],
		},
	])
	assert.equal(await receiveChannel(source, request, secret), null)
	assert.equal(await receiveChannelDeliveries(source, request, "wrong_signing_key"), null)
})

void test("private conversation checks can read an address from a fixed API path", async () => {
	const source = /** @type {any} */ (structuredClone(line))
	source.surfaces.channel = { protocol: "catalog", maxReplyCharacters: 5000 }
	source.reference.surfaces.channel.private_conversation_check = {
		proof: "signature",
		identity: { id: "userId", when: {} },
		conversation: { path: "/v2/bot/profile", append_address: true, id: "userId", when: {} },
	}
	const { credential, identity, conversation } = channelMessages.channelPrivateConversationChecks(
		source,
		"Ufixture",
	)
	assert.equal(credential, "channel_access_token")
	assert.equal(identity.url, "https://api.line.me/v2/bot/info")
	assert.equal(conversation.url, "https://api.line.me/v2/bot/profile/Ufixture")
	assert.equal(conversation.headers.has("authorization"), false)
	assert.equal(channelMessages.channelPrivateConversationChecks(source, "other/address"), null)
	assert.equal(
		await channelMessages.readChannelPrivateConversation(
			source,
			Response.json({ userId: "Ufixture" }),
		),
		"Ufixture",
	)
})

void test("LINE uses the signed bot account and prepares direct text replies", async () => {
	const [receipt] = line.reference.surfaces.events.examples
	assert.deepEqual(
		await channelMessages.receiveChannelDeliveries(
			"line",
			{
				body: Buffer.from(receipt.body),
				headers: new Headers(receipt.headers),
			},
			receipt.secret,
		),
		[],
	)
	const item = {
		type: "message",
		mode: "active",
		webhookEventId: "01HATT9P832TB1DEF1X5C3EVY7",
		source: { type: "user", userId: "U680c2d9b7a7b4796a40c333d325bd9c3" },
		message: { type: "text", id: "468789577898262530", text: "Hello" },
	}
	const payload = {
		destination: receipt.expected.account,
		events: [item, { ...item, mode: "standby" }],
	}
	const deliveries = await channelMessages.receiveChannelDeliveries(
		"line",
		await signedRequest("line", JSON.stringify(payload), secret),
		secret,
	)
	assert.equal(deliveries[0].account, receipt.expected.account)
	const [address] = deliveries[0].messages
	assert.equal(address.space, item.source.userId)
	assert.equal(address.text, item.message.text)
	assert.deepEqual(deliveries[1].messages, [])
	const { credential, request } = channelReplyRequest("line", address, "Reply")
	assert.equal(credential, "channel_access_token")
	assert.equal(request.url, "https://api.line.me/v2/bot/message/push")
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(await request.json(), {
		to: item.source.userId,
		messages: [{ type: "text", text: "Reply" }],
	})
	assert.deepEqual(
		splitText("line", "🍎".repeat(2501)).map((chunk) => chunk.length),
		[5000, 2],
	)
	assert.throws(
		() => channelReplyRequest("line", address, "🍎".repeat(2501)),
		/Invalid channel reply/u,
	)
})

void test("Telegram verifies the receiver token and preserves the text conversation address", async () => {
	assert.equal(await receiveChannel("telegram", transport(direct, "incorrect"), secret), null)
	assert.deepEqual(await receiveChannel("telegram", transport(direct, secret), secret), {
		proof: "shared_token",
		messages: [
			{
				kind: "direct",
				space: "1111111",
				thread: null,
				id: "1111111:1365",
				sender: "1111111",
				text: "/start",
			},
		],
	})
	const topic = {
		...direct,
		message: {
			...direct.message,
			chat: { id: -1_001_111_111, type: "supergroup" },
			message_thread_id: 42,
		},
	}
	const result = await receiveChannel("telegram", transport(topic, secret), secret)
	assert.deepEqual(
		result.messages.map(({ kind, space, thread }) => [kind, space, thread]),
		[["shared", "-1001111111", "42"]],
	)
	assert.deepEqual(
		await receiveChannel("telegram", transport({ update_id: 10_001, message: {} }, secret), secret),
		{
			proof: "shared_token",
			messages: [],
		},
	)
})

void test("Telegram replies prepare the exact bot operation without attaching the Vault token", async () => {
	const { request, credential } = channelReplyRequest(
		"telegram",
		{ space: "-1001111111", thread: "42" },
		"Hello café",
	)
	assert.equal(credential, "bot_token")
	assert.equal(request.url, "https://api.telegram.org/sendMessage")
	assert.equal(request.method, "POST")
	assert.equal(request.redirect, "manual")
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
		chat_id: "-1001111111",
		message_thread_id: "42",
		text: "Hello café",
	})
	const directReply = channelReplyRequest("telegram", { space: "1111111", thread: null }, "Hello")
	assert.equal(
		new URLSearchParams(await directReply.request.text()).has("message_thread_id"),
		false,
	)
	assert.deepEqual(
		await readChannelReply("telegram", Response.json({ ok: true, result: { message_id: 1366 } })),
		{
			ok: true,
			id: "1366",
		},
	)
	assert.deepEqual(
		await readChannelReply(
			"telegram",
			Response.json({ ok: false, description: "fixture rejection" }),
		),
		{
			ok: false,
			id: null,
		},
	)
	assert.throws(
		() => channelReplyRequest("telegram", { space: "1111111", thread: null }, "💬".repeat(4097)),
		/Invalid channel reply/u,
	)
})

// Envelope fields from the Events API examples; the signing key is a local fixture.
// https://docs.slack.dev/reference/events/app_mention/
// https://docs.slack.dev/reference/events/message.im/
// https://docs.slack.dev/reference/methods/chat.postMessage/
const slackNow = 1_780_000_000_000
const slack = {
	type: "event_callback",
	team_id: "T123ABC456",
	event_id: "Ev0PV52K21",
	event: {
		type: "message",
		channel_type: "im",
		user: "U2147483697",
		text: "Hello bot",
		ts: "1355517523.000005",
		channel: "D2147483697",
	},
}

void test("Slack authenticates direct messages and threads app mentions under their original message", async () => {
	const signed = (payload, signingKey = secret) =>
		signedRequest("slack", JSON.stringify(payload), signingKey, { nowMs: slackNow })
	const receive = async (payload, signingKey) =>
		receiveChannel("slack", await signed(payload, signingKey), secret, { nowMs: slackNow })

	assert.equal(await receive(slack, "wrong_signing_key"), null)
	assert.deepEqual(await receive(slack), {
		proof: "signature",
		account: "T123ABC456",
		messages: [
			{
				kind: "direct",
				space: "D2147483697",
				thread: null,
				id: "D2147483697:1355517523.000005",
				sender: "U2147483697",
				text: "Hello bot",
			},
		],
	})
	const mention = {
		...slack,
		event: { ...slack.event, type: "app_mention", channel: "C123ABC456" },
	}
	const top = await receive(mention)
	assert.deepEqual(
		top.messages.map(({ kind, space, thread }) => [kind, space, thread]),
		[["shared", "C123ABC456", "1355517523.000005"]],
	)
	assert.equal(
		(await receive({ ...mention, event: { ...mention.event, thread_ts: "1355517520.000001" } }))
			.messages[0].thread,
		"1355517520.000001",
	)
	for (const delivery of [
		{ ...slack, event: { ...slack.event, bot_id: "B123ABC456", subtype: "bot_message" } },
		{ ...slack, event: { ...slack.event, subtype: "message_changed" } },
		{ ...mention, event: { ...mention.event, bot_id: "B123ABC456" } },
		{ ...slack, event: { ...slack.event, channel_type: "channel" } },
		{ ...slack, type: "url_verification" },
		{ ...slack, team_id: null },
	]) {
		assert.deepEqual((await receive(delivery)).messages, [])
	}
})

void test("Slack replies use the bot credential and preserve plain text and thread address", async () => {
	const address = { space: "C123ABC456", thread: "1355517523.000005" }
	const { request, credential } = channelReplyRequest("slack", address, "Plain <@U123> & café")
	assert.equal(credential, "bot_token")
	assert.equal(request.url, "https://slack.com/api/chat.postMessage")
	assert.equal(request.method, "POST")
	assert.equal(request.redirect, "manual")
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
		channel: address.space,
		thread_ts: address.thread,
		text: "Plain <@U123> & café",
		mrkdwn: "false",
		unfurl_links: "false",
		unfurl_media: "false",
	})
	const { request: directReply } = channelReplyRequest(
		"slack",
		{ space: "D2147483697", thread: null },
		"Hello",
	)
	assert.equal(new URLSearchParams(await directReply.text()).has("thread_ts"), false)
	assert.deepEqual(
		await readChannelReply("slack", Response.json({ ok: true, ts: "1503435956.000247" })),
		{
			ok: true,
			id: "1503435956.000247",
		},
	)
	assert.deepEqual(
		await readChannelReply("slack", Response.json({ ok: false, error: "channel_not_found" })),
		{
			ok: false,
			id: null,
		},
	)
	assert.throws(
		() => channelReplyRequest("slack", address, "💬".repeat(4001)),
		/Invalid channel reply/u,
	)
})

void test("channel splitting preserves paragraphs, line endings, and exact message text", () => {
	const prefix = "A paragraph\r\n\r\n"
	const next = "x".repeat(4096)
	const text = prefix + next
	assert.deepEqual(splitText("telegram", text), [prefix, next])
	const beforeCrLf = "x".repeat(4095)
	assert.deepEqual(splitText("telegram", beforeCrLf + "\r\n"), [beforeCrLf, "\r\n"])
	assert.deepEqual(splitText("telegram", ""), [])
	const slackFirst = "x".repeat(3997) + "\n"
	const slackText = slackFirst + "abcd"
	assert.deepEqual(splitText("slack", slackText), [slackFirst, "abcd"])
	assert.throws(() => splitText("unknown-channel", text), /unknown catalog channel/iu)
})

void test("channel splitting respects vendor character units without breaking surrogate pairs", () => {
	const telegram = "🙂".repeat(4096)
	const discord = "🙂".repeat(1000)
	assert.deepEqual(splitText("telegram", telegram + "🙂"), [telegram, "🙂"])
	assert.deepEqual(splitText("discord", discord + "🙂"), [discord, "🙂"])
	assert.deepEqual(splitText("discord", "x".repeat(1999) + "🙂"), ["x".repeat(1999), "🙂"])
})

void test("Telegram prepares its typing indicator within the authorized chat and optional topic", async () => {
	const typing = channelTypingRequest("telegram", { space: "-1001111111", thread: "42" })
	assert.equal(typing.credential, "bot_token")
	assert.equal(typing.request.url, "https://api.telegram.org/sendChatAction")
	assert.equal(typing.request.method, "POST")
	assert.equal(typing.request.redirect, "manual")
	assert.equal(typing.request.headers.has("authorization"), false)
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await typing.request.text())), {
		chat_id: "-1001111111",
		message_thread_id: "42",
		action: "typing",
	})
	const direct = channelTypingRequest("telegram", { space: "1111111", thread: null })
	assert.deepEqual(Object.fromEntries(new URLSearchParams(await direct.request.text())), {
		chat_id: "1111111",
		action: "typing",
	})
	assert.equal(await readChannelTyping("telegram", Response.json({ ok: true, result: true })), true)
	assert.equal(
		await readChannelTyping("telegram", Response.json({ ok: true, result: false })),
		false,
	)
	assert.equal(await readChannelTyping("telegram", Response.json({ ok: true })), false)
	assert.equal(
		await readChannelTyping("telegram", Response.json({ ok: false, result: true })),
		false,
	)
	assert.equal(
		await readChannelTyping("telegram", Response.redirect("https://outside.example")),
		false,
	)
	assert.equal(channelTypingRequest("slack", { space: "D2147483697", thread: null }), null)
	assert.equal(channelTypingRequest("discord", { space: "123", thread: null }), null)
	assert.throws(
		() => channelTypingRequest("telegram", { space: "", thread: null }),
		/Invalid channel typing/,
	)
})

void test("a signed page envelope admits text from its own sender and binds the credential to that profile", async () => {
	const source = "facebook-messenger"
	const page = "13335557779"
	const person = "12446668880"
	const event = {
		recipient: { id: page },
		sender: { id: person },
		timestamp: 1_796_688_000_000,
		message: { mid: "m_fixture_message", text: "Hello" },
	}
	const body = JSON.stringify({
		object: "page",
		entry: [
			{
				id: page,
				messaging: [
					event,
					{ ...event, message: { mid: "m_fixture_echo", text: "Internal echo", is_echo: true } },
					{ ...event, delivery: { mids: ["m_fixture_message"] } },
					{
						recipient: { id: page },
						sender: { id: person },
						delivery: { mids: ["m_fixture_message"] },
					},
				],
			},
		],
	})
	const request = await signedRequest(source, body, secret)
	assert.deepEqual(await channelMessages.receiveChannelDeliveries(source, request, secret), [
		{
			proof: "signature",
			account: page,
			messages: [
				{
					kind: "direct",
					space: person,
					thread: null,
					id: "m_fixture_message",
					sender: person,
					text: "Hello",
				},
			],
		},
		{ proof: "signature", account: page, messages: [] },
		{ proof: "signature", account: page, messages: [] },
		{ proof: "signature", account: page, messages: [] },
	])
	assert.equal(
		await channelMessages.receiveChannelDeliveries(source, request, "changed_signing_key"),
		null,
	)
	const checks = channelMessages.channelPrivateConversationChecks(source, person)
	assert.equal(checks.identity.url, "https://graph.facebook.com/v27.0/me?fields=id%2Cname")
	assert.equal(checks.conversation.url, "https://graph.facebook.com/v27.0/12446668880?fields=id")
	assert.equal(checks.conversation.headers.has("authorization"), false)
	assert.equal(
		await channelMessages.readChannelPrivateIdentity(source, Response.json({ id: page })),
		page,
	)
	assert.equal(
		await channelMessages.readChannelPrivateConversation(source, Response.json({ id: person })),
		person,
	)
	const { request: reply } = channelReplyRequest(source, { space: person, thread: null }, "Reply")
	assert.equal(reply.url, "https://graph.facebook.com/v27.0/me/messages")
	assert.deepEqual(await reply.json(), {
		recipient: { id: person },
		messaging_type: "RESPONSE",
		message: { text: "Reply" },
	})
})

void test("shared conversation replies require the exact thread and organization verified by the reply credential", async () => {
	const source = /** @type {any} */ ({
		format: 1,
		id: "discussion",
		name: "Discussion",
		surfaces: {
			webhook: { setup: "import" },
			channel: { protocol: "catalog", maxReplyCharacters: 3000 },
		},
		reference: {
			domain: "issues.example.com",
			categories: ["communications"],
			sources: {},
			credentials: {
				key: {
					type: "secret",
					label: "Reply token",
					fields: [{ id: "token", label: "Token", secret: true }],
				},
			},
			surfaces: {
				api: {
					type: "graphql",
					base_url: "https://issues.example.com",
					accepts: [
						{ credential: "key", send: { header: "Authorization", value: "Bearer {token}" } },
					],
				},
				events: {
					verify: {
						type: "hmac_sha256",
						encoding: "hex",
						header: "X-Signature",
						header_format: "{signature}",
						signed_content: "{body}",
					},
					event_type: "{body.event}",
					event_id: "{body.id}",
					event_account: "{body.organization}",
				},
				channel: {
					shared_conversation: {
						organization: "data.thread.organization",
						viewer: "data.viewer.id",
						space: "data.thread.id",
						check: {
							credential: "key",
							request: "POST /graphql",
							static_body: {
								query: "query($id: ID!) { viewer { id } thread(id: $id) { id organization } }",
							},
							body: { variables: { id: "{address.space}" } },
						},
					},
					messages: [
						{
							event: "comment.created",
							kind: "shared",
							id: "{body.id}",
							space: "{body.thread}",
							sender: "{body.actor}",
							text: "{body.text}",
						},
					],
					reply: {
						credential: "key",
						request: "POST /graphql",
						static_body: {
							query: "mutation($id: ID!, $text: String!) { reply(id: $id, text: $text) { id } }",
						},
						body: { variables: { id: "{address.space}", text: "{text}" } },
					},
				},
			},
		},
	})
	const { defineService } = await import("@checkfu/integrations/validate")
	const checked = defineService(source)
	const space = "encoded-thread=="
	const team = "configured-org"
	const { credential, request } = channelMessages.channelSharedConversationCheck(checked, space)
	assert.equal(credential, "key")
	assert.equal(request.url, "https://issues.example.com/graphql")
	assert.equal(request.redirect, "manual")
	assert.equal(request.headers.has("authorization"), false)
	assert.deepEqual(await request.json(), {
		query: checked.reference.surfaces.channel.shared_conversation.check.static_body.query,
		variables: { id: space },
	})

	const receipt = { viewer: { id: "reply-author" }, thread: { id: space, organization: team } }
	const grant = await channelMessages.readChannelSharedConversation(
		checked,
		Response.json({ data: receipt }),
		team,
		space,
	)
	assert.deepEqual(grant, { team, space, botUser: "reply-author" })
	for (const data of [
		{ ...receipt, viewer: null },
		{ ...receipt, thread: { id: "other-thread", organization: team } },
		{ ...receipt, thread: { id: space, organization: "other-org" } },
	]) {
		assert.equal(
			await channelMessages.readChannelSharedConversation(
				checked,
				Response.json({ data }),
				team,
				space,
			),
			null,
		)
	}
	const address = { route: team, space, thread: null }
	assert.throws(
		() => channelReplyRequest(checked, address, "hello"),
		/verified shared conversation/u,
	)
	assert.throws(
		() => channelReplyRequest(checked, { ...address, route: "other-org" }, "hello", grant),
		/verified shared conversation/u,
	)
	assert.throws(
		() => channelReplyRequest(checked, { ...address, space: "other-thread" }, "hello", grant),
		/verified shared conversation/u,
	)
	const reply = channelReplyRequest(checked, address, "hello {literal}", grant)
	assert.deepEqual(await reply.request.json(), {
		query: checked.reference.surfaces.channel.reply.static_body.query,
		variables: { id: space, text: "hello {literal}" },
	})

	const unbounded = structuredClone(source)
	unbounded.reference.surfaces.channel.shared_conversation.check.body.variables.id = "unscoped"
	assert.throws(() => defineService(unbounded), /bound to the shared conversation/u)
})
