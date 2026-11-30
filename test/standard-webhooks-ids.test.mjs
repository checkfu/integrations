import assert from "node:assert/strict"
import { createHmac, randomBytes } from "node:crypto"
import { test } from "node:test"
import { verifyWebhookDelivery } from "@checkfu/integrations/triggers"

const now = 1_800_000_000_000
const timestamp = String(now / 1000)
const key = randomBytes(32)
const secret = "whsec_" + key.toString("base64")
const body = Buffer.from('{"action":"created"}\n')

function signedHeaders(id) {
  const signature = createHmac("sha256", key)
    .update(`${id}.${timestamp}.`)
    .update(body)
    .digest("base64")
  return new Headers({
    "webhook-id": id,
    "webhook-timestamp": timestamp,
    "webhook-signature": "v1," + signature,
  })
}

test("Standard Webhooks returns the exact authenticated opaque identifier", async t => {
  for (const [label, id] of [
    ["underscore and hyphen", "delivery_2-1"],
    ["colon", "account:receipt:1"],
    ["slash", "batch/receipt/1"],
    ["128 characters", "a".repeat(128)],
    ["129 characters", "a".repeat(129)],
    ["1024 characters", "a".repeat(1024)],
  ]) {
    await t.test(label, async () => {
      const headers = signedHeaders(id)
      assert.equal(await verifyWebhookDelivery(body, headers, secret, now), headers.get("webhook-id"))
    })
  }
})

test("Standard Webhooks declines missing, empty, delimited, and unauthenticated identifiers", async () => {
  const missing = signedHeaders("receipt")
  missing.delete("webhook-id")
  assert.equal(await verifyWebhookDelivery(body, missing, secret, now), null)
  assert.equal(await verifyWebhookDelivery(body, signedHeaders(""), secret, now), null)
  assert.equal(await verifyWebhookDelivery(body, signedHeaders("receipt.1"), secret, now), null)
  const altered = signedHeaders("account:receipt:1")
  altered.set("webhook-id", "account:receipt:2")
  assert.equal(await verifyWebhookDelivery(body, altered, secret, now), null)
})
