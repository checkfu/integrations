import assert from "node:assert/strict"
import { generateKeyPairSync, sign } from "node:crypto"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { LinearWebhookClient } from "@linear/sdk/webhooks"
import { sign as signGitHub } from "@octokit/webhooks-methods"
import { Paddle } from "@paddle/paddle-node-sdk"
import { webhooks as polar } from "@polar-sh/sdk/2027-01"
import { verifyKey } from "discord-interactions"
import { Webhook as StandardWebhook } from "standardwebhooks"
import Stripe from "stripe"
import { Webhook as SvixWebhook } from "svix"
import { verifyDiscordInteraction } from "@checkfu/integrations/channels"
import { signedRequest } from "@checkfu/integrations/testing"
import { verifyStandardWebhook, verifyWebhook } from "@checkfu/integrations/webhooks"

const endpointSecret = "whsec_" + Buffer.alloc(32, 7).toString("base64")
const deliveryId = "delivery_example"
const standardHeaders = (id, time, signature) => ({
  "webhook-id": id,
  "webhook-timestamp": String(time / 1000),
  "webhook-signature": signature,
})
const nowSeconds = () => Math.floor(Date.now() / 1000) * 1000
const verifiedStandardId = async (body, headers, secret, nowMs) => {
  const result = await verifyStandardWebhook({ body, headers }, secret, { nowMs })
  return result.ok ? result.id : null
}
const eventFields = (result) => {
  if (!result.ok) return result
  const { ok, account, event, id } = result
  return { ok, account, event, id }
}
const eventReceipt = (id, event) => ({ ok: true, id, event, account: null })

test("the packaged library has no runtime or peer dependencies", () => {
  const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"))
  assert.equal(manifest.dependencies, undefined)
  assert.equal(manifest.peerDependencies, undefined)
  assert.equal(manifest.optionalDependencies, undefined)
})

test("Standard Webhooks signs a delivery this library verifies", async () => {
  const body = Buffer.from('{"message":"café"}\n')
  const now = nowSeconds()
  const sdk = new StandardWebhook(endpointSecret)
  const headers = standardHeaders(deliveryId, now, sdk.sign(deliveryId, new Date(now), body))
  assert.equal(await verifiedStandardId(body, new Headers(headers), endpointSecret, now), deliveryId)
  assert.equal(await verifiedStandardId(body.subarray(0, -1), new Headers(headers), endpointSecret, now), null)

  // Dots are signing delimiters. The reference SDK accepts them within ids.
  const dottedId = "delivery.example"
  const dotted = standardHeaders(dottedId, now, sdk.sign(dottedId, new Date(now), body))
  assert.deepEqual(sdk.verify(body, dotted), { message: "café" })
  assert.equal(await verifiedStandardId(body, new Headers(dotted), endpointSecret, now), null)

  // Both verifiers accept unprefixed base64 key material.
  const bareSecret = endpointSecret.slice("whsec_".length)
  assert.deepEqual(new StandardWebhook(bareSecret).verify(body, headers), { message: "café" })
  assert.equal(await verifiedStandardId(body, new Headers(headers), bareSecret, now), deliveryId)
})

for (const [source, event] of [["clerk", "user.created"], ["resend", "email.received"]]) {
  test(`Svix signs a ${source} delivery this library verifies`, async () => {
    const sdk = new SvixWebhook(endpointSecret)
    const body = Buffer.from(JSON.stringify({ type: event }))
    const now = nowSeconds()
    const headers = new Headers({
      "svix-id": deliveryId,
      "svix-timestamp": String(now / 1000),
      "svix-signature": sdk.sign(deliveryId, new Date(now), body),
    })
    assert.deepEqual(eventFields(await verifyWebhook(source, { body, headers }, endpointSecret, { nowMs: now })), eventReceipt(deliveryId, event))
  })
}

test("AgentMail Svix proof preserves the event ID across distinct delivery IDs", async () => {
  const sdk = new SvixWebhook(endpointSecret)
  const event = "message.opened"
  const eventId = "agentmail-event-fixture"
  // Body fields follow https://docs.agentmail.to/api-reference/webhooks/events/message-opened.md.
  const body = Buffer.from(JSON.stringify({
    type: "event",
    event_type: event,
    event_id: eventId,
    open: {
      inbox_id: "fixture@example.test",
      thread_id: "thread-fixture",
      message_id: "message-fixture",
      timestamp: "2026-12-07T00:00:00Z",
    },
  }))
  const now = nowSeconds()
  for (const svixId of [deliveryId, deliveryId + "-inbox"]) {
    const headers = new Headers({
      "svix-id": svixId,
      "svix-timestamp": String(now / 1000),
      "svix-signature": sdk.sign(svixId, new Date(now), body),
    })
    assert.deepEqual(
      eventFields(await verifyWebhook("agentmail", { body, headers }, endpointSecret, { nowMs: now })),
      eventReceipt(eventId, event),
    )
    const changed = Buffer.from(body.toString().replace(eventId, "different-event"))
    assert.deepEqual(
      await verifyWebhook("agentmail", { body: changed, headers }, endpointSecret, { nowMs: now }),
      { ok: false, reason: "signature" },
    )
  }
  const ambiguousId = deliveryId + ".extra"
  const ambiguous = new Headers({
    "svix-id": ambiguousId,
    "svix-timestamp": String(now / 1000),
    "svix-signature": sdk.sign(ambiguousId, new Date(now), body),
  })
  assert.deepEqual(
    await verifyWebhook("agentmail", { body, headers: ambiguous }, endpointSecret, { nowMs: now }),
    { ok: false, reason: "signature" },
  )
})

test("Stripe signs a delivery this library verifies", async () => {
  const event = "charge.refunded"
  const body = JSON.stringify({ id: deliveryId, type: event }) + "\n"
  const now = nowSeconds()
  const signature = await Stripe.webhooks.generateTestHeaderStringAsync({ payload: body, secret: endpointSecret, timestamp: now / 1000 })
  const headers = new Headers({ "stripe-signature": signature })
  assert.deepEqual(eventFields(await verifyWebhook("stripe", { body: Buffer.from(body), headers }, endpointSecret, { nowMs: now })), eventReceipt(deliveryId, event))
})

test("Octokit signs a GitHub delivery this library verifies", async () => {
  const secret = "example-github-webhook-secret"
  const body = JSON.stringify({ action: "opened", issue: { number: 1 }, repository: { id: 53 } })
  const signature = await signGitHub(secret, body)
  const headers = new Headers({ "x-hub-signature-256": signature })
  assert.deepEqual(eventFields(await verifyWebhook("github", { body: Buffer.from(body), headers }, secret)), {
    ok: true, event: "issues.opened", account: "53", id: signature.slice("sha256=".length),
  })
})

test("Discord and this library agree on signed interaction bytes", async () => {
  const { privateKey, publicKey } = generateKeyPairSync("ed25519")
  const key = publicKey.export({ type: "spki", format: "der" }).subarray(-32).toString("hex")
  const body = Buffer.from('{"type":1}\n')
  const now = nowSeconds()
  const timestamp = String(now / 1000)
  const signature = sign(null, Buffer.concat([Buffer.from(timestamp), body]), privateKey).toString("hex")
  const headers = new Headers({ "x-signature-timestamp": timestamp, "x-signature-ed25519": signature })
  for (const [bytes, valid] of [[body, true], [body.subarray(0, -1), false]]) {
    assert.equal(await verifyKey(bytes, signature, timestamp, key), valid)
    assert.equal(await verifyDiscordInteraction(bytes, headers, key, now), valid)
  }
})

test("Linear and this library agree on a signed body and its freshness", async () => {
  const secret = "example-linear-webhook-secret"
  const sdk = new LinearWebhookClient(secret)
  const account = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
  const now = Date.now()
  for (const age of [0, 61_000]) {
    const valid = age === 0
    const body = Buffer.from(JSON.stringify({ type: "Issue", action: "create", organizationId: account, webhookTimestamp: now - age }))
    const { headers } = await signedRequest("linear", body, secret, { nowMs: now })
    const signature = headers.get("linear-signature")
    if (valid) assert.equal(sdk.verify(body, signature), true)
    else assert.throws(() => sdk.verify(body, signature))
    const result = await verifyWebhook("linear", { body, headers }, secret, { nowMs: now })
    assert.equal(result.ok, valid)
    if (valid) {
      assert.equal(result.account, account)
      assert.equal(result.event, "Issue.create")
    }
  }
})

test("Paddle and this library enforce the same signature freshness limit", async () => {
  const sdk = new Paddle("paddle_example_api_key")
  const secret = "pdl_ntfset_example_webhook_secret"
  const event = "transaction.completed"
  const body = JSON.stringify({ event_id: deliveryId, event_type: event })
  const now = nowSeconds()
  const realNow = Date.now
  Date.now = () => now
  try {
    for (const age of [0, 4, 6]) {
      const request = await signedRequest("paddle", body, secret, { nowMs: now - age * 1000 })
      const signature = request.headers.get("paddle-signature")
      const valid = age < 5
      assert.equal(await sdk.webhooks.isSignatureValid(body, secret, signature), valid)
      const result = await verifyWebhook("paddle", request, secret, { nowMs: now })
      assert.deepEqual(eventFields(result), valid ? eventReceipt(deliveryId, event) : { ok: false, reason: "timestamp" })
    }
  } finally {
    Date.now = realNow
  }
})

const polarKeys = [
  ["decoded", endpointSecret],
  ["literal", endpointSecret, endpointSecret],
  ["legacy prefix", "polar_whs_example_webhook_secret"],
]

for (const [format, secret, key] of polarKeys) {
  test(`Polar signatures using ${format} key material`, async () => {
    const body = Buffer.from('{"type":"fixture.unsupported"}')
    const now = nowSeconds()
    const headers = format === "literal"
      ? standardHeaders(deliveryId, now, new StandardWebhook(Buffer.from(key), { format: "raw" }).sign(deliveryId, new Date(now), body))
      : Object.fromEntries((await signedRequest("polar", body, secret, { id: deliveryId, nowMs: now })).headers)
    // The SDK checks the signature before it reports an unknown event type.
    await assert.rejects(() => polar.validateEvent(body, headers, secret), polar.PolarWebhookUnknownTypeError)
    await assert.rejects(() => polar.validateEvent(body.subarray(0, -1), headers, secret), polar.PolarWebhookVerificationError)
    assert.deepEqual(
      eventFields(await verifyWebhook("polar", { body, headers: new Headers(headers) }, secret, { nowMs: now })),
      eventReceipt(deliveryId, "fixture.unsupported"),
    )
  })
}
