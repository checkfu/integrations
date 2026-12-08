import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { signStandardWebhook, generateWebhookSecret, verifyStandardWebhook } from "@checkfu/integrations/webhooks"
import { signedRequest } from "@checkfu/integrations/testing"

const first = Buffer.alloc(32, 1).toString("base64")
const second = "whsec_" + Buffer.alloc(32, 2).toString("base64")
const payload = Buffer.from('{"text":"café"}\n')
const id = "delivery/example"
const timestampSeconds = Math.floor(Date.now() / 1000)

test("signStandardWebhook agrees with the vendor reference for both rotation keys", async () => {
  const signature = await signStandardWebhook({ id, timestampSeconds, payload, secrets: [first, second] })
  assert.deepEqual(
    signature.split(" "),
    [first, second].map(secret => new Webhook(secret).sign(id, new Date(timestampSeconds * 1000), payload)),
  )
  const headers = new Headers({
    "webhook-id": id,
    "webhook-timestamp": String(timestampSeconds),
    "webhook-signature": signature,
  })
  for (const secret of [first, second]) {
    const outcome = await verifyStandardWebhook({ body: payload, headers }, secret)
    assert.equal(outcome.ok, true)
    assert.equal(outcome.id, id)
    assert.deepEqual(outcome.payload, { text: "café" })
  }
  assert.deepEqual(await verifyStandardWebhook({ body: payload.subarray(0, -1), headers }, first), {
    ok: false,
    reason: "signature",
  })
})

test("signing validates IDs and secret material", async () => {
  for (const invalid of [
    { id: "includes.dot" },
    { id: "" },
    { timestampSeconds: 1.2 },
    { secrets: [] },
    { secrets: Buffer.alloc(23, 1).toString("base64") },
    { secrets: Buffer.alloc(65, 1).toString("base64") },
  ]) {
    await assert.rejects(() => signStandardWebhook({ id, timestampSeconds, payload, secrets: first, ...invalid }))
  }
})

test("generated secrets round-trip through the test request and the verifier", async () => {
  const secret = generateWebhookSecret()
  assert.match(secret, /^whsec_[a-z0-9+/]{43}=$/iu)
  const request = await signedRequest("webhook", payload, secret, { id, nowMs: timestampSeconds * 1000 })
  const verified = await verifyStandardWebhook(request, secret)
  assert.equal(verified.ok, true)
  assert.equal(verified.id, id)
})
