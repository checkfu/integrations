import assert from "node:assert/strict"
import { test } from "node:test"
import { receiveChannel, channelReplyRequest, readChannelReply } from "@checkfu/integrations/channel-messages"

// Message fields from Telegram's webhook examples. The transport token is a fixture.
// https://core.telegram.org/bots/webhooks#testing-your-bot-with-updates
// https://core.telegram.org/bots/api#sendmessage
const secret = "receiver_fixture_token"
const direct = {
  update_id: 10000,
  message: {
    message_id: 1365,
    from: { id: 1111111 },
    chat: { id: 1111111, type: "private" },
    text: "/start",
  },
}
const transport = (payload, token) => ({
  body: Buffer.from(JSON.stringify(payload)),
  headers: new Headers({ "X-Telegram-Bot-Api-Secret-Token": token }),
})

test("Telegram verifies the receiver token and preserves the text conversation address", async () => {
  assert.equal(await receiveChannel("telegram", transport(direct, "incorrect"), secret), null)
  assert.deepEqual(await receiveChannel("telegram", transport(direct, secret), secret), {
    proof: "shared_token",
    messages: [{
      kind: "direct", space: "1111111", thread: null, id: "1111111:1365", sender: "1111111", text: "/start",
    }],
  })
  const topic = { ...direct, message: {
    ...direct.message, chat: { id: -1001111111, type: "supergroup" }, message_thread_id: 42,
  } }
  const result = await receiveChannel("telegram", transport(topic, secret), secret)
  assert.deepEqual(result.messages.map(({ kind, space, thread }) => [kind, space, thread]), [
    ["shared", "-1001111111", "42"],
  ])
  assert.deepEqual(await receiveChannel("telegram", transport({ update_id: 10001, message: {} }, secret), secret), {
    proof: "shared_token", messages: [],
  })
})

test("Telegram replies prepare the exact bot operation without attaching the Vault token", async () => {
  const { request, credential } = channelReplyRequest("telegram", { space: "-1001111111", thread: "42" }, "Hello café")
  assert.equal(credential, "bot_token")
  assert.equal(request.url, "https://api.telegram.org/sendMessage")
  assert.equal(request.method, "POST")
  assert.equal(request.redirect, "manual")
  assert.equal(request.headers.has("authorization"), false)
  assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
    chat_id: "-1001111111", message_thread_id: "42", text: "Hello café",
  })
  const directReply = channelReplyRequest("telegram", { space: "1111111", thread: null }, "Hello")
  assert.equal(new URLSearchParams(await directReply.request.text()).has("message_thread_id"), false)
  assert.deepEqual(await readChannelReply("telegram", Response.json({ ok: true, result: { message_id: 1366 } })), {
    ok: true, id: "1366",
  })
  assert.deepEqual(await readChannelReply("telegram", Response.json({ ok: false, description: "fixture rejection" })), {
    ok: false, id: null,
  })
  assert.throws(() => channelReplyRequest("telegram", { space: "1111111", thread: null }, "💬".repeat(4097)), /Invalid channel reply/u)
})
