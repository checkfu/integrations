import assert from "node:assert/strict"
import { test } from "node:test"
import { channels } from "@checkfu/integrations/channels"
import { channelTypingRequest, readChannelTyping } from "@checkfu/integrations/channel-messages"

// Each row is the vendor's documented typing or working indicator for the conversation a message
// came from, with the response the vendor documents for it.
// https://developers.facebook.com/docs/messenger-platform/send-messages/sender-actions
// https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api/sender-actions
// https://developers.line.biz/en/reference/messaging-api/#display-a-loading-indicator
// https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-send-and-receive-messages
// https://docs.slack.dev/reference/methods/assistant.threads.setStatus
// https://developers.facebook.com/documentation/business-messaging/whatsapp/typing-indicators
// https://core.telegram.org/bots/api#sendchataction
const cases = [
	{
		source: "facebook-messenger",
		address: { space: "12446668880", thread: null },
		credential: "page_access_token",
		url: "https://graph.facebook.com/v27.0/me/messages",
		body: { recipient: { id: "12446668880" }, sender_action: "typing_on" },
		ok: { recipient_id: "12446668880" },
	},
	{
		source: "instagram",
		address: { space: "1254477777772919", thread: null, route: "17841405309211844" },
		credential: "access_token",
		url: "https://graph.instagram.com/v27.0/17841405309211844/messages",
		body: { recipient: { id: "1254477777772919" }, sender_action: "typing_on" },
		ok: { recipient_id: "1254477777772919" },
	},
	{
		source: "line",
		address: { space: "U4af4980629", thread: null },
		credential: "channel_access_token",
		url: "https://api.line.me/v2/bot/chat/loading/start",
		body: { chatId: "U4af4980629", loadingSeconds: 20 },
		ok: {},
	},
	{
		source: "microsoft-teams",
		address: {
			space: "a:1fixture",
			thread: null,
			route: "account_fixture_1",
			base: "https://smba.trafficmanager.net/fixture",
		},
		credential: "bot",
		url: "https://smba.trafficmanager.net/fixture/v3/conversations/a%3A1fixture/activities",
		body: { type: "typing" },
		ok: null,
	},
	{
		source: "slack",
		address: { space: "D2147483697", thread: "1355517523.000005" },
		credential: "bot_token",
		url: "https://slack.com/api/assistant.threads.setStatus",
		form: {
			channel_id: "D2147483697",
			thread_ts: "1355517523.000005",
			status: "is typing...",
		},
		ok: { ok: true },
		refused: { ok: false, error: "missing_scope" },
	},
	{
		source: "whatsapp",
		address: { space: "US.13491208655302741918", thread: null, route: "106540352242922" },
		message: "wamid.fixture-text",
		credential: "access_token",
		url: "https://graph.facebook.com/v27.0/106540352242922/messages",
		body: {
			message_id: "wamid.fixture-text",
			messaging_product: "whatsapp",
			status: "read",
			typing_indicator: { type: "text" },
		},
		ok: { success: true },
		refused: { success: false },
	},
	{
		source: "telegram",
		address: { space: "1111111", thread: null },
		credential: "bot_token",
		url: "https://api.telegram.org/sendChatAction",
		form: { chat_id: "1111111", action: "typing" },
		ok: { ok: true, result: true },
		refused: { ok: true, result: false },
	},
]

for (const row of cases) {
	void test(`${row.source} prepares its documented typing indicator`, async () => {
		const typing = channelTypingRequest(
			row.source,
			row.address,
			row.message === undefined ? {} : { message: row.message },
		)
		assert.ok(typing)
		assert.equal(typing.credential, row.credential)
		assert.equal(typing.request.method, "POST")
		assert.equal(typing.request.url, row.url)
		assert.equal(typing.request.redirect, "manual")
		assert.equal(typing.request.headers.has("authorization"), false)
		const text = await typing.request.text()
		if (row.form === undefined) {
			assert.deepEqual(JSON.parse(text), row.body)
		} else {
			assert.deepEqual(Object.fromEntries(new URLSearchParams(text)), row.form)
		}
		const ok =
			row.ok === null ? new Response(null, { status: 200 }) : Response.json(row.ok, { status: 200 })
		assert.equal(await readChannelTyping(row.source, ok), true)
		assert.equal(await readChannelTyping(row.source, Response.json({}, { status: 400 })), false)
		assert.equal(
			await readChannelTyping(row.source, Response.redirect("https://outside.example")),
			false,
		)
		if (row.refused !== undefined) {
			assert.equal(await readChannelTyping(row.source, Response.json(row.refused)), false)
		}
	})
}

void test("an indicator tied to a thread or a message has no request without it", () => {
	assert.equal(channelTypingRequest("slack", { space: "D2147483697", thread: null }), null)
	assert.equal(
		channelTypingRequest("whatsapp", {
			space: "US.13491208655302741918",
			thread: null,
			route: "106540352242922",
		}),
		null,
	)
})

void test("LINE shows its loading animation only in a one-to-one chat", () => {
	// https://developers.line.biz/en/reference/messaging-api/#display-a-loading-indicator
	// https://developers.line.biz/en/docs/messaging-api/getting-user-ids/
	for (const space of ["Ca56f94637c", "Ra8dbf4c2f1"]) {
		assert.equal(channelTypingRequest("line", { space, thread: null }), null, space)
	}
	assert.ok(channelTypingRequest("line", { space: "U4af4980629", thread: null }))
})

void test("a channel whose vendor has no indicator has no typing rule", () => {
	for (const source of ["agentmail", "github", "google-chat", "linear", "linq", "viber"]) {
		assert.equal(channelTypingRequest(source, { space: "space", thread: null }), null, source)
		assert.equal(channels[source].surface.typing, undefined, source)
	}
	// A deferred interaction already shows that the app is thinking until the reply edits it.
	assert.equal(channelTypingRequest("discord", { space: "123", thread: null }), null)
})

void test("a typing request refuses an address that is not one path segment", () => {
	assert.throws(
		() => channelTypingRequest("instagram", { space: "1", thread: null, route: "../me" }),
		/Invalid channel route/,
	)
	assert.throws(
		() =>
			channelTypingRequest("microsoft-teams", {
				space: "a:1",
				thread: null,
				base: "https://outside.example/fixture",
			}),
		/Invalid channel service address/,
	)
})
