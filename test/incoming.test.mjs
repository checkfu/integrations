import assert from "node:assert/strict"
import { generateKeyPairSync, randomBytes, sign } from "node:crypto"
import { test } from "node:test"
import {
  discordInteractionResponses,
  discordPrivateResponse,
  discordReplyRequest,
  receiveDiscordInteraction,
  verifyDiscordInteraction,
} from "@checkfu/integrations/channels"
import { signedRequest } from "@checkfu/integrations/testing"
import { verifyStandardWebhook } from "@checkfu/integrations/webhooks"

async function verifiedStandardId(body, headers, secret, nowMs) {
  const result = await verifyStandardWebhook({ body, headers }, secret, { nowMs })
  return result.ok ? result.id : null
}

const now = 1_800_000_000_000
const timestamp = String(now / 1000)
const body = Buffer.from('{"text":"café"}\n')

test("verifies the webhook delivery ID, raw bytes, and timestamp on a signed request", async () => {
  const key = randomBytes(32)
  const secret = "whsec_" + key.toString("base64")
  const id = "delivery_1"
  const { headers } = await signedRequest("webhook", body, secret, { id, nowMs: now })
  headers.set("webhook-signature", "v1,invalid " + headers.get("webhook-signature"))
  assert.equal(await verifiedStandardId(body, headers, secret, now), id)
  assert.equal(await verifiedStandardId(body, headers, secret, now + 301_000), null)
  assert.equal(await verifiedStandardId(Buffer.from("{}"), headers, secret, now), null)
  headers.set("webhook-id", "delivery_2")
  assert.equal(await verifiedStandardId(body, headers, secret, now), null)
})

test("verifies a Discord interaction with a generated application key", async () => {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519")
  const key = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("hex")
  const signature = sign(null, Buffer.concat([Buffer.from(timestamp), body]), privateKey)
  const headers = new Headers({
    "x-signature-timestamp": timestamp,
    "x-signature-ed25519": signature.toString("hex"),
  })
  assert.equal(await verifyDiscordInteraction(body, headers, key, now), true)
  assert.equal(await verifyDiscordInteraction(body, headers, key, now + 301_000), false)
  assert.equal(await verifyDiscordInteraction(Buffer.from("{}"), headers, key, now), false)
})

// https://docs.discord.com/developers/interactions/receiving-and-responding
test("decodes authenticated Discord guild commands and supplies private interaction responses", async () => {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519")
  const key = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("hex")
  function signed(bytes) {
    const signature = sign(null, Buffer.concat([Buffer.from(timestamp), bytes]), privateKey)
    return {
      body: bytes,
      headers: new Headers({
        "x-signature-timestamp": timestamp,
        "x-signature-ed25519": signature.toString("hex"),
      }),
    }
  }
  const command = {
    type: 2,
    id: "123",
    application_id: "456",
    guild_id: "789",
    channel_id: "1011",
    token: "fixture_token",
    data: { type: 1, name: "support", options: [{ value: "test" }] },
  }
  const request = signed(Buffer.from(JSON.stringify(command)))
  assert.deepEqual(await receiveDiscordInteraction(request, key, now), {
    kind: "command",
    id: "123",
    applicationId: "456",
    guildId: "789",
    channelId: "1011",
    token: "fixture_token",
    name: "support",
    sentAt: now,
  })
  assert.deepEqual(await receiveDiscordInteraction(signed(Buffer.from('{"type":1}')), key, now), { kind: "ping" })
  assert.deepEqual(await receiveDiscordInteraction(signed(Buffer.from('{"type":3}')), key, now), { kind: "ignored" })
  assert.deepEqual(await receiveDiscordInteraction(signed(Buffer.from([0xff])), key, now), { kind: "ignored" })
  for (const changed of [
    { guild_id: undefined },
    { channel_id: "not-numeric" },
    { token: "../escape" },
    { data: { type: 2, name: "support" } },
  ]) {
    const unsupported = signed(Buffer.from(JSON.stringify({ ...command, ...changed })))
    assert.deepEqual(await receiveDiscordInteraction(unsupported, key, now), { kind: "ignored" })
  }
  const altered = { ...request, body: Buffer.from(JSON.stringify({ ...command, channel_id: "1012" })) }
  assert.equal(await receiveDiscordInteraction(altered, key, now), null)
  assert.equal(await receiveDiscordInteraction(request, key, now + 301_000), null)

  assert.deepEqual(discordInteractionResponses.pong, { type: 1 })
  assert.deepEqual(discordInteractionResponses.deferredPrivate, { type: 5, data: { flags: 64 } })
  assert.deepEqual(discordPrivateResponse("@everyone"), {
    type: 4,
    data: { content: "@everyone", flags: 64, allowed_mentions: { parse: [] } },
  })
})

test("Discord replies edit the original interaction without following redirects or pinging mentions", async () => {
  const reply = discordReplyRequest("123", "test_token", "@everyone")
  assert.equal(reply.url, "https://discord.com/api/v10/webhooks/123/test_token/messages/@original")
  assert.equal(reply.method, "PATCH")
  assert.equal(reply.redirect, "manual")
  assert.deepEqual(await reply.json(), { content: "@everyone", allowed_mentions: { parse: [] } })
  assert.throws(() => discordReplyRequest("123", "../unsafe", "response"), /Invalid Discord/)
})
