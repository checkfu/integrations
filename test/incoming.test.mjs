import assert from "node:assert/strict"
import { createHmac, generateKeyPairSync, randomBytes, sign } from "node:crypto"
import { test } from "node:test"
import { discordReplyRequest, verifyDiscordInteraction } from "@checkfu/integrations/channels"
import { verifyStandardWebhook } from "@checkfu/integrations/webhooks"

async function verifiedStandardId(body, headers, secret, nowMs) {
  const result = await verifyStandardWebhook({ body, headers }, secret, { nowMs })
  return result.ok ? result.id : null
}

const now = 1_800_000_000_000
const timestamp = String(now / 1000)
const body = Buffer.from('{"text":"café"}\n')

test("verifies the webhook delivery ID, raw bytes, and timestamp with an independent signer", async () => {
  const key = randomBytes(32)
  const secret = "whsec_" + key.toString("base64")
  const id = "delivery_1"
  const signature = createHmac("sha256", key).update(`${id}.${timestamp}.`).update(body).digest("base64")
  const headers = new Headers({
    "webhook-id": id,
    "webhook-timestamp": timestamp,
    "webhook-signature": "v1,invalid v1," + signature,
  })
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

test("Discord replies edit the original interaction without following redirects or pinging mentions", async () => {
  const reply = discordReplyRequest("123", "test_token", "@everyone")
  assert.equal(reply.url, "https://discord.com/api/v10/webhooks/123/test_token/messages/@original")
  assert.equal(reply.method, "PATCH")
  assert.equal(reply.redirect, "manual")
  assert.deepEqual(await reply.json(), { content: "@everyone", allowed_mentions: { parse: [] } })
  assert.throws(() => discordReplyRequest("123", "../unsafe", "response"), /Invalid Discord/)
})
