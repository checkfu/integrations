import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { defineService } from "@checkfu/integrations/validate"
import { channelReplyRequest, readChannelReply, receiveChannel } from "@checkfu/integrations/channel-messages"

const service = defineService({
  format: 1,
  id: "private-chat",
  name: "Private chat",
  surfaces: { channel: { protocol: "catalog", maxReplyCharacters: 50 }, webhook: { setup: "import" } },
  reference: {
    domain: "chat.example.com",
    categories: [],
    sources: { channel: { read: "2026-12-07", from: ["https://chat.example.com/docs"] } },
    credentials: {
      key: { type: "secret", label: "Reply token", fields: [{ id: "token", label: "Token", secret: true }] },
    },
    surfaces: {
      api: {
        type: "actions",
        base_url: "https://chat.example.com",
        accepts: [{ credential: "key", send: { header: "Authorization", value: "Bearer {token}" } }],
      },
      events: {
        verify: {
          type: "hmac_sha256",
          encoding: "hex",
          header: "X-Chat-Signature",
          header_format: "sha256={signature}",
          signed_content: "{body}",
        },
        event_type: "{body.event}",
        event_id: "{body.id}",
      },
      channel: {
        route: "{body.workspace}",
        messages: [
          {
            event: "message",
            id: "{body.id}",
            kind: "shared",
            space: "{body.room}",
            thread: ["{body.thread}"],
            sender: "{body.user}",
            text: "{body.text}",
          },
        ],
        reply: {
          request: "POST /v1/messages",
          credential: "key",
          id: "{body.id}",
          body: { room: "{address.space}", thread: "{address.thread}", text: "{text}" },
        },
      },
    },
  },
})
const secret = "private-channel-fixture"

test("private channels receive authenticated text and prepare credential-free threaded replies", async () => {
  const body = Buffer.from(
    '{"event":"message","id":"evt1","workspace":"work1","room":"inbox","thread":"topic","user":"sender","text":"Hi"}',
  )
  const signature = createHmac("sha256", secret).update(body).digest("hex")
  const headers = new Headers({ "X-Chat-Signature": `sha256=${signature}`, "X-Event": "message" })
  const delivery = await receiveChannel(service, { body, headers }, secret)
  assert.deepEqual(delivery, {
    proof: "signature",
    account: "work1",
    messages: [{ id: "evt1", kind: "shared", space: "inbox", thread: "topic", sender: "sender", text: "Hi" }],
  })
  assert.equal(await receiveChannel(service, { body, headers }, "wrong-key"), null)
  const unbound = structuredClone(service)
  unbound.reference.surfaces.events.event_type = "{header.X-Event}"
  assert.deepEqual(await receiveChannel(unbound, { body, headers }, secret), {
    proof: "signature",
    account: "work1",
    messages: [],
  })
  const { request, credential } = channelReplyRequest(service, delivery.messages[0], "Hello")
  assert.equal(credential, "key")
  assert.equal(request.url, "https://chat.example.com/v1/messages")
  assert.equal(request.headers.has("authorization"), false)
  assert.equal(request.redirect, "manual")
  assert.deepEqual(await request.json(), { room: "inbox", thread: "topic", text: "Hello" })
  assert.deepEqual(await readChannelReply(service, Response.json({ id: "m1" })), { ok: true, id: "m1" })
  assert.throws(() => channelReplyRequest(service, delivery.messages[0], "a".repeat(51)), /Invalid channel reply/u)
})

test("signed text parts stay in one message and replies target the verified conversation", async () => {
  const source = structuredClone(service)
  const { events, channel } = source.reference.surfaces
  events.event_account = "{body.workspace}"
  delete channel.route
  channel.messages[0] = {
    ...channel.messages[0],
    kind: "direct",
    when: { "{body.group}": false },
    text: { items: "body.parts", value: "value", when: { type: "text" } },
  }
  channel.reply.request = "POST /v1/conversations/{address.space}/messages"
  const definition = defineService(source)
  const secret = "fixture-private-chat"
  const message = {
    id: "signed-message",
    event: "message",
    workspace: "work1",
    room: "chat-1",
    user: "sender",
    group: false,
    parts: [
      { type: "text", value: "Hello " },
      { type: "image", value: "ignored" },
      { type: "text", value: "world" },
      { type: "text", value: 12 },
    ],
  }
  const signed = value => {
    const body = Buffer.from(JSON.stringify(value))
    const signature = createHmac("sha256", secret).update(body).digest("hex")
    return { body, headers: new Headers({ "x-chat-signature": "sha256=" + signature }) }
  }
  const delivery = await receiveChannel(definition, signed(message), secret)
  assert.deepEqual(delivery, {
    proof: "signature",
    account: "work1",
    messages: [
      {
        id: "signed-message",
        kind: "direct",
        space: "chat-1",
        sender: "sender",
        thread: null,
        text: "Hello world",
      },
    ],
  })
  for (const alternate of [
    { group: true },
    { group: "false" },
    { group: undefined },
    { parts: { type: "text", value: "not an array" } },
    { parts: [{ type: "image", value: "not text" }] },
  ]) {
    assert.deepEqual((await receiveChannel(definition, signed({ ...message, ...alternate }), secret)).messages, [])
  }
  assert.equal(await receiveChannel(definition, { ...signed(message), body: Buffer.from("{}") }, secret), null)

  const address = delivery.messages[0]
  const { credential, request } = channelReplyRequest(definition, address, "Reply")
  assert.equal(credential, "key")
  assert.equal(request.url, "https://chat.example.com/v1/conversations/chat-1/messages")
  assert.equal(request.headers.has("authorization"), false)
  assert.deepEqual(await request.json(), { room: "chat-1", text: "Reply" })
  for (const space of ["..", "one/two", "one%2ftwo", "https://other.example"]) {
    assert.throws(() => channelReplyRequest(definition, { ...address, space }, "Reply"), /Invalid channel space/u)
  }

  const invalid = structuredClone(source)
  invalid.reference.surfaces.channel.messages[0].text.items = "header.parts"
  assert.throws(() => defineService(invalid), /text.*JSON item/u)
})
