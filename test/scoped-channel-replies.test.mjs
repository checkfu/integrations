import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { channelReplyRequest, readChannelReply, receiveChannel } from "@checkfu/integrations/channel-messages"
import linq from "@checkfu/integrations/services/linq"

test("a signed inbound message keeps its conversation and the reply uses the vendor's chat receipt", async () => {
  const [fixture] = linq.reference.surfaces.events.examples
  const auth = new Webhook(fixture.secret)
  const event = JSON.parse(fixture.body)
  const nowMs = Date.parse(fixture.at)
  const request = {
    body: Buffer.from(fixture.body),
    headers: new Headers(fixture.headers),
  }
  assert.equal(auth.sign(event.event_id, new Date(nowMs), fixture.body), fixture.headers["webhook-signature"])
  const delivery = await receiveChannel("linq", request, fixture.secret, { nowMs })
  assert.deepEqual(delivery, { proof: "signature", account: event.partner_id, messages: [{
    id: event.data.id, kind: "direct", space: event.data.chat.id, thread: null,
    sender: event.data.sender_handle.id, text: "Fixture text",
  }] })
  const reply = channelReplyRequest("linq", delivery.messages[0], "Hello")
  assert.equal(reply.credential, "api_key")
  assert.equal(reply.request.method, "POST")
  assert.equal(reply.request.url, "https://api.linqapp.com/api/partner/v3/chats/" + event.data.chat.id + "/messages")
  assert.equal(reply.request.headers.has("authorization"), false)
  assert.equal(reply.request.redirect, "manual")
  assert.deepEqual(await reply.request.json(), { message: { parts: [{ type: "text", value: "Hello" }] } })
  assert.deepEqual(await readChannelReply("linq", Response.json({
    chat_id: event.data.chat.id, message: { id: "reply-id", delivery_status: "pending" },
  })), { ok: true, id: "reply-id" })
  assert.deepEqual(await readChannelReply("linq", Response.json({
    chat_id: event.data.chat.id, message: { delivery_status: "pending" },
  })), { ok: false, id: null })

  const part = structuredClone(event)
  part.data.chat.is_group = true
  const signed = value => {
    const body = JSON.stringify(value)
    const headers = new Headers(fixture.headers)
    headers.set("webhook-signature", auth.sign(value.event_id, new Date(nowMs), body))
    return { body: Buffer.from(body), headers }
  }
  const shared = await receiveChannel("linq", signed(part), fixture.secret, { nowMs })
  assert.equal(shared.messages[0].kind, "shared")
  part.data.sender_handle.is_me = true
  assert.deepEqual((await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages, [])
  for (const allowed of [false, null, undefined]) {
    part.data.sender_handle.is_me = allowed
    assert.equal((await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages[0].kind, "shared")
  }
  part.webhook_version = "2025-01-01"
  assert.deepEqual((await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages, [])
  part.webhook_version = "2026-02-03"
  delete part.partner_id
  assert.deepEqual((await receiveChannel("linq", signed(part), fixture.secret, { nowMs })).messages, [])
})
