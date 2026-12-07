import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import brandfetch from "@checkfu/integrations/services/brandfetch"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

// Brandfetch documents the SDK and the event envelope used by this synthetic fixture.
// https://docs.brandfetch.com/delivery-methods/webhooks/best-practices.md#verify-with-an-official-library
// https://docs.brandfetch.com/delivery-methods/webhooks/overview.md#example-event-payload
const [example] = brandfetch.reference.surfaces.events.examples
const body = Buffer.from(example.body)
const payload = JSON.parse(example.body)
const sdk = new Webhook(example.secret)
const expected = {
  ok: true,
  ...example.expected,
  claimed: { event: null, id: null },
  payload,
}

function receive(headers, nowMs) {
  return verifyWebhook(brandfetch.id, { body, headers: new Headers(headers) }, example.secret, { nowMs })
}

test("the generated Brandfetch verifier accepts the recorded Standard Webhooks fixture", async () => {
  const at = new Date(example.at)
  assert.equal(sdk.sign(example.headers["webhook-id"], at, body), example.headers["webhook-signature"])
  assert.deepEqual(await receive(example.headers, at.getTime()), expected)
})

test("the unsigned Brandfetch attempt ID cannot change the verified message ID", async () => {
  const at = new Date()
  const headers = {
    "webhook-id": example.headers["webhook-id"],
    "webhook-timestamp": String(Math.floor(at.getTime() / 1000)),
    "webhook-signature": sdk.sign(example.headers["webhook-id"], at, body),
    "webhook-delivery-id": "attempt_first",
  }
  const laterAttempt = { ...headers, "webhook-delivery-id": "attempt_replaced" }
  for (const delivery of [headers, laterAttempt]) {
    assert.deepEqual(sdk.verify(body, delivery), payload)
    assert.deepEqual(await receive(delivery, at.getTime()), expected)
  }
  const changedMessage = { ...headers, "webhook-id": "msg_tampered" }
  assert.throws(() => sdk.verify(body, changedMessage), /No matching signature/u)
  assert.deepEqual(await receive(changedMessage, at.getTime()), { ok: false, reason: "signature" })
})
