import assert from "node:assert/strict"
import { randomBytes } from "node:crypto"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { signedRequest } from "@checkfu/integrations/testing"
import { verifyWebhook, webhookHandshake } from "@checkfu/integrations/webhooks"

const account = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
const eventId = "9fa2f7b0-26f9-4941-be94-229b12b4d5c0"
const secret = randomBytes(32).toString("base64url")
const now = 1_800_000_000_000

const signed = (source, event) => signedRequest(source, JSON.stringify(event) + "\n", secret)

test("GitHub keeps changed unsigned claims out of the trusted fields", async () => {
  const payload = { repository: { id: 2345 }, action: "opened", issue: { number: 1 } }
  const { body, headers } = await signed("github", payload)
  const result = await verifyWebhook("github", { body, headers }, secret)
  assert.deepEqual(result, {
    ok: true,
    proof: "signature",
    id: headers.get("x-hub-signature-256").slice(7),
    account: "2345",
    event: "issues.opened",
    claimed: { id: null, event: null },
    payload,
  })
  headers.set("x-github-delivery", "a-different-id")
  headers.set("x-github-event", "pull_request")
  assert.deepEqual(await verifyWebhook("github", { body, headers }, secret), {
    ...result,
    claimed: { id: "a-different-id", event: "pull_request.opened" },
  })
  assert.deepEqual(await verifyWebhook("github", { body: body.subarray(0, -1), headers }, secret), {
    ok: false,
    reason: "signature",
  })
})

test("Linear checks the signed timestamp but keeps one identity when the same event is resent", async () => {
  const event = { type: "Issue", action: "update", organizationId: account, data: { id: eventId } }
  const first = await signed("linear", { ...event, webhookTimestamp: now })
  const later = now + 1_000
  const retry = await signed("linear", { ...event, webhookTimestamp: later })
  retry.headers.set("linear-delivery", "retry-claim")
  const result = await verifyWebhook("linear", first, secret, { nowMs: now })
  assert.equal(result.ok, true)
  assert.equal(result.event, "Issue.update")
  assert.equal(result.account, account)
  assert.deepEqual(await verifyWebhook("linear", retry, secret, { nowMs: later }), {
    ...result,
    claimed: { event: null, id: "retry-claim" },
    payload: { ...event, webhookTimestamp: later },
  })
  assert.deepEqual(await verifyWebhook("linear", first, secret, { nowMs: now + 61_000 }), {
    ok: false,
    reason: "timestamp",
  })
})

test("Notion setup recognizes only the challenge and events require its verification token", async () => {
  const challenge = value =>
    webhookHandshake("notion", {
      body: Buffer.from(JSON.stringify(value)),
      method: "POST",
      headers: new Headers(),
    })
  assert.deepEqual(await challenge({ verification_token: secret }), { secret })
  assert.equal(await challenge({ verification_token: secret, id: eventId }), null)
  const payload = { type: "page.content_updated", id: eventId, workspace_id: account, data: { title: "café" } }
  const request = await signed("notion", payload)
  assert.deepEqual(await verifyWebhook("notion", request, secret), {
    ok: true,
    proof: "signature",
    id: eventId,
    account,
    event: "page.content_updated",
    claimed: { event: null, id: null },
    payload,
  })
  assert.deepEqual(await verifyWebhook("notion", request, "incorrect"), { ok: false, reason: "signature" })
})

const paymentSecret = "whsec_example_stripe_endpoint_secret"
const paddleSecret = "pdl_ntfset_example_paddle_endpoint_secret"
const standardKey = randomBytes(32)
const standardSecret = "whsec_" + standardKey.toString("base64")

async function signEndpoint(spec, event, id, at) {
  const body = Buffer.from(JSON.stringify(event) + "\n")
  const request = await signedRequest(spec.source, body, spec.secret, { id, nowMs: at })
  if (spec.literalKey) {
    const signature = new Webhook(Buffer.from(spec.secret), { format: "raw" }).sign(id, new Date(at), body)
    request.headers.set("webhook-signature", signature)
  }
  if (spec.idHeader !== undefined) {
    const signatureHeader = spec.idHeader.replace(/id$/u, "signature")
    request.headers.set(signatureHeader, "v1,invalid " + request.headers.get(signatureHeader))
  }
  if (spec.timedHeader !== undefined) {
    const { header, signatureField, join } = spec.timedHeader
    const [timestamp, signature] = request.headers.get(header).split(join)
    request.headers.set(header, [timestamp, signatureField + "=invalid", signature].join(join))
  }
  return request
}

const newSources = [
  { source: "clerk", idHeader: "svix-id", secret: standardSecret },
  { source: "resend", idHeader: "svix-id", secret: standardSecret },
  { source: "polar", idHeader: "webhook-id", secret: standardSecret },
  { source: "polar", idHeader: "webhook-id", secret: standardSecret, literalKey: true },
  {
    source: "stripe",
    secret: paymentSecret,
    timedHeader: { header: "stripe-signature", signatureField: "v1", join: "," },
  },
  {
    source: "paddle",
    secret: paddleSecret,
    timedHeader: { header: "paddle-signature", signatureField: "h1", join: ";" },
  },
]

const endpointEvents = {
  clerk: ["user.created", "user.updated", "user.deleted"],
  resend: ["email.received", "email.delivered", "email.bounced"],
  polar: ["order.paid", "order.refunded", "subscription.canceled"],
  stripe: ["checkout.session.completed", "payment_intent.payment_failed", "charge.refunded"],
  paddle: ["transaction.completed", "transaction.payment_failed", "subscription.canceled"],
}

for (const spec of newSources) {
  test(`${spec.source}${spec.literalKey ? " legacy" : ""} reports authenticated events and preserves signed delivery identity`, async () => {
    const id = "evt_01hv8x2axb33yr5y238zfwcn5p"
    const payloadFor = event =>
      spec.source === "paddle"
        ? { event_type: event, event_id: id, data: { name: "Café" } }
        : { type: event, id: spec.idHeader === undefined ? id : "different_body_id", data: { name: "Café" } }
    for (const event of [...endpointEvents[spec.source], "other.event"]) {
      const payload = payloadFor(event)
      const { body, headers } = await signEndpoint(spec, payload, id, now)
      const read = ({ requestBody = body, requestHeaders = headers, secret = spec.secret, nowMs = now } = {}) =>
        verifyWebhook(spec.source, { body: requestBody, headers: requestHeaders }, secret, { nowMs })
      const receipt = {
        ok: true,
        proof: "signature",
        id,
        account: null,
        event,
        claimed: { id: null, event: null },
        payload,
      }
      assert.deepEqual(await read(), receipt)
      const retry = await signEndpoint(spec, payload, id, now + 1_000)
      assert.deepEqual(await read({ requestHeaders: retry.headers, nowMs: now + 1_000 }), receipt)
      assert.deepEqual(await read({ requestBody: body.subarray(0, -1) }), { ok: false, reason: "signature" })
      assert.equal((await read({ secret: "whsec_incorrect_endpoint_secret" })).ok, false)
      const maxAge = spec.source === "paddle" ? 5_000 : 300_000
      assert.deepEqual(await read({ nowMs: now - maxAge - 1 }), { ok: false, reason: "timestamp" })
      assert.deepEqual(await read({ nowMs: now + maxAge + 1_000 }), { ok: false, reason: "timestamp" })
      if (spec.idHeader !== undefined) {
        headers.set(spec.idHeader, "unverified")
        assert.deepEqual(await read(), { ok: false, reason: "signature" })
      }
    }
  })
}
