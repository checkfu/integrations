import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import line from "@checkfu/integrations/services/line"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

// Public interoperability vector, including the sample key and exact original bytes.
// https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/#signature-verification-procedure
const secret = "8c570fa6dd201bb328f1c1eac23a96d8"
const signature = "GhRKmvmHys4Pi8DxkF4+EayaH0OqtJtaZxgTD9fMDLs="
const destination = "U8e742f61d673b39c7fff3cecb7536ef0"
const body = Buffer.from('{"destination":"U8e742f61d673b39c7fff3cecb7536ef0","events":[]}')
const rawRequest = (body, signature) => ({ body, headers: new Headers({ "x-line-signature": signature }) })
const signedRequest = value => {
  const body = Buffer.from(JSON.stringify(value))
  return rawRequest(body, createHmac("sha256", secret).update(body).digest("base64"))
}

function definition(overrides = {}) {
  const events = line.reference.surfaces.events
  return {
    ...line,
    surfaces: { webhook: { setup: "import" } },
    reference: {
      ...line.reference,
      surfaces: { events: { ...events, event_account: "{body.destination}", ...overrides } },
    },
  }
}

test("the published empty batch authenticates without producing an event", async () => {
  const source = definition()
  assert.deepEqual(await verifyWebhook(source, rawRequest(body, signature), secret), {
    ok: true, proof: "signature", event: null, id: null, account: destination,
    claimed: { event: null, id: null }, payload: { destination, events: [] }, events: [],
  })
  const modified = Buffer.concat([body, Buffer.from("\n")])
  assert.deepEqual(await verifyWebhook(source, rawRequest(modified, signature), secret),
    { ok: false, reason: "signature" })
})

test("direct and nested array selectors resolve authenticated items in delivery order", async () => {
  const first = { type: "message", webhookEventId: "event-a" }
  const second = { type: "follow", webhookEventId: "event-b" }
  const events = [
    { event: "message", id: "event-a", account: destination, payload: first },
    { event: "follow", id: "event-b", account: destination, payload: second },
  ]

  const flat = await verifyWebhook(definition(), signedRequest({ destination, events: [first, second] }), secret)
  assert.equal(flat.ok, true)
  assert.equal(flat.event, null)
  assert.equal(flat.id, null)
  assert.deepEqual(flat.events, events)

  const payload = { destination, entry: [{ changes: [first] }, { changes: [] }, { changes: [second] }] }
  const nested = await verifyWebhook(definition({ batch: "body.entry.*.changes" }), signedRequest(payload), secret)
  assert.equal(nested.ok, true)
  assert.deepEqual(nested.events, events)

  const root = await verifyWebhook(definition({ batch: "body", event_account: undefined }),
    signedRequest([first, second]), secret)
  assert.equal(root.ok, true)
  assert.deepEqual(root.events, events.map(event => ({ ...event, account: null })))

  const headerClaim = signedRequest({ destination, events: [first] })
  headerClaim.headers.set("x-event-id", "unsigned-id")
  const claimed = await verifyWebhook(definition({ event_id: "{header.x-event-id}" }), headerClaim, secret)
  assert.equal(claimed.ok, true)
  assert.equal(claimed.claimed.id, "unsigned-id")
  assert.equal(claimed.events[0].id, null)
})

test("batch verification rejects malformed items and plans without a raw-body proof", async () => {
  const invalidPayloads = [
    { destination },
    { destination, events: { type: "message" } },
    { destination, events: [{ type: "message" }, 1] },
  ]
  for (const payload of invalidPayloads) {
    assert.deepEqual(await verifyWebhook(definition(), signedRequest(payload), secret),
      { ok: false, reason: "malformed" })
  }
  const nested = definition({ batch: "body.entry.*.changes" })
  assert.deepEqual(await verifyWebhook(nested, signedRequest({ entry: [{ changes: [] }, {}] }), secret),
    { ok: false, reason: "malformed" })

  const unsupportedPlans = [
    { batch: undefined },
    { batch: "header.x-line-signature" },
    { batch: "body.entry.*.*.changes" },
    { event_id: "{body.deliveryId}" },
    { verify: { type: "token", header: "x-token" } },
    { body_formats: ["form"] },
  ]
  for (const plan of unsupportedPlans) {
    assert.deepEqual(await verifyWebhook(definition(plan), rawRequest(body, signature), secret),
      { ok: false, reason: "unknown_source" })
  }
})
