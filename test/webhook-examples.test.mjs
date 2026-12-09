import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { signedRequest } from "@checkfu/integrations/testing"
import { verifyWebhook, webhooks } from "@checkfu/integrations/webhooks"

const folder = new URL("../catalog/services/", import.meta.url)
const examples = readdirSync(folder).filter(name => name.endsWith(".yaml")).flatMap(name => {
  const definition = parse(readFileSync(new URL(name, folder), "utf8"))
  return (definition.reference.surfaces.events?.examples ?? []).map(example => ({ ...example, source: definition.id }))
})

test("the first published form-encoded webhook example is present", () => {
  assert.ok(examples.some(example => example.source === "slack"))
})

test("Checkr's published compact JSON signature is covered", () => {
  assert.ok(examples.some(example => example.source === "checkr"))
})

// https://circleci.com/docs/guides/integration/outbound-webhooks/#verify-webhook-signatures
test("CircleCI signing agrees with the published non-JSON golden vector", async () => {
  const request = await signedRequest("circleci", "foo", "secret")
  assert.equal(request.headers.get("circleci-signature"),
    "v1=773ba44693c7553d6ee20f61ea5d2757a9a4f4a44d2841ae4e95b52e4cd62db4")
  assert.deepEqual(await verifyWebhook("circleci", request, "secret"), {
    ok: false, reason: "malformed",
  })
})

// https://docs.lemonsqueezy.com/help/webhooks/webhook-requests
// https://docs.lemonsqueezy.com/help/webhooks/signing-requests
test("Lemon Squeezy reads the event from the signed resource envelope", async () => {
  const secret = "fixture-lemon-squeezy"
  const body = Buffer.from('{"meta":{"event_name":"order_created"},"data":{"type":"orders","id":"1"}}')
  const signature = createHmac("sha256", secret).update(body).digest("hex")
  const headers = new Headers({
    "X-Signature": signature,
    "X-Event-Name": "order_refunded",
  })
  const result = await verifyWebhook("lemonsqueezy", { body, headers }, secret)
  assert.equal(result.ok, true)
  assert.equal(result.event, "order_created")
  assert.equal(result.id, null)
  assert.equal(result.account, null)
  const changed = Buffer.from(body.toString().replace("order_created", "order_refunded"))
  assert.deepEqual(await verifyWebhook("lemonsqueezy", { body: changed, headers }, secret), {
    ok: false, reason: "signature",
  })
})

// https://developers.docusign.com/platform/webhooks/connect/json-sim-event-model
// https://github.com/docusign/code-examples-node/blob/master/lib/connect/examples/validateWebhookMessage.js
test("Docusign verifies the JSON SIM bytes against any configured signature slot", async () => {
  const secret = "fixture-docusign-connect-key"
  const body = Buffer.from('{"event":"envelope-sent","configurationId":10242474,"retryCount":0}\n')
  const hmac = createHmac("sha256", secret)
  hmac.write(body)
  hmac.end()
  const signature = hmac.read().toString("base64")
  const headers = new Headers({
    "X-DocuSign-Signature-1": Buffer.alloc(32, 1).toString("base64"),
    "X-DocuSign-Signature-100": signature,
  })
  const result = await verifyWebhook("docusign", { body, headers }, secret)
  assert.equal(result.ok, true)
  assert.equal(result.event, "envelope-sent")
  assert.equal(result.id, null)
  assert.deepEqual(await verifyWebhook("docusign", { body: body.subarray(0, -1), headers }, secret), {
    ok: false, reason: "signature",
  })
  headers.delete("X-DocuSign-Signature-100")
  headers.set("X-DocuSign-Signature-101", signature)
  assert.deepEqual(await verifyWebhook("docusign", { body, headers }, secret), {
    ok: false, reason: "signature",
  })
})

const metadata = ({ event, id, account }) => ({ event, id, account })

for (const { source, at, name, secret, headers: sampleHeaders, body: sampleBody, expected } of examples) {
  test(`${source}: ${name} agrees with the vendor example and refuses changes`, async () => {
    const headers = new Headers(sampleHeaders)
    const body = Buffer.from(sampleBody)
    const nowMs = Date.parse(at)
    const plan = webhooks[source]
    const spec = plan.verify[0]
    const proofHeader = spec?.type === "standard_webhooks" ? "webhook-signature" : spec?.header ?? plan.sharedToken?.header
    assert.ok(proofHeader)
    const tolerance = spec?.timestamp?.tolerance_seconds ?? spec?.tolerance_seconds
    const maximum = tolerance === "host" ? 300 : tolerance
    const timing = { nowMs, ...(tolerance === "host" ? { timestampToleranceSeconds: maximum } : {}) }
    const result = await verifyWebhook(source, { headers, body }, secret, timing)
    assert.equal(result.ok, true)
    const { events } = /** @type {{ events?: import("@checkfu/integrations/webhooks").VerifiedWebhook["events"] }} */ (result)
    assert.deepEqual({ proof: result.proof, ...metadata(result),
      ...(events === undefined ? {} : { events: events.map(metadata) }) }, expected)

    const changedHeaders = new Headers(headers)
    changedHeaders.set(proofHeader, headers.get(proofHeader) + "tampered")
    for (const [request, key] of [
      [{ headers: changedHeaders, body }, secret],
      [{ headers, body }, secret + "tampered"],
    ]) {
      assert.equal((await verifyWebhook(source, request, key, timing)).ok, false)
    }
    const changedBody = await verifyWebhook(source, { headers, body: Buffer.concat([body, Buffer.from("\n")]) }, secret, timing)
    if (expected.proof === "shared_token") {
      assert.equal(changedBody.ok, true)
      assert.deepEqual(metadata(changedBody), { event: null, id: null, account: null })
    } else {
      assert.equal(changedBody.ok, false)
    }
    if (typeof maximum === "number") {
      assert.deepEqual(await verifyWebhook(source, { headers, body }, secret, {
        ...timing, nowMs: nowMs + (maximum + 1) * 1000,
      }), {
        ok: false, reason: "timestamp",
      })
    }
  })
}


test("unsigned content type cannot change the interpretation of a signed body", async () => {
  const secret = "test-slack-signing-secret"
  const payload = { event: { type: "app_mention" }, event_id: "Ev123", note: "&event_id=another" }
  const request = await signedRequest("slack", JSON.stringify(payload), secret)
  const original = await verifyWebhook("slack", request, secret)
  assert.ok(original.ok)
  assert.equal(original.id, "Ev123")
  request.headers.set("content-type", "application/x-www-form-urlencoded")
  assert.deepEqual(await verifyWebhook("slack", request, secret), original)
})

// Bitbucket's published Node.js signature example and documented delivery headers.
// https://support.atlassian.com/bitbucket-cloud/docs/manage-webhooks/#Validating-webhook-deliveries
// https://support.atlassian.com/bitbucket-cloud/docs/event-payloads/
test("Bitbucket signs the raw body and keeps delivery headers under claims", async () => {
  const body = Buffer.from('{"hello":"world","webhook":"secret"}')
  const headers = new Headers({
    "x-hub-signature": "sha256=c48e50b1d349b665dd7bf48bd243f22d5a22758c3f86714f0774aac3cab8fc5e",
    "x-event-key": "repo:push",
    "x-request-uuid": "00000000-0000-4000-8000-000000000001",
  })
  const key = "It's a Secret to Everybody"
  const result = await verifyWebhook("bitbucket", { body, headers }, key)
  assert.deepEqual(result, {
    ok: true, proof: "signature", event: null, id: null, account: null,
    claimed: { event: "repo:push", id: "00000000-0000-4000-8000-000000000001" },
    payload: { hello: "world", webhook: "secret" },
  })
  assert.deepEqual(await verifyWebhook("bitbucket", { body: Buffer.concat([body, Buffer.from("\n")]), headers }, key), {
    ok: false, reason: "signature",
  })
  headers.set("x-event-key", "repo:updated")
  assert.deepEqual(await verifyWebhook("bitbucket", { body, headers }, key), {
    ...result, claimed: { ...result.claimed, event: "repo:updated" },
  })
})

// https://raw.githubusercontent.com/square/square-nodejs-sdk/master/tests/integration/webhooks.test.ts
test("Square authenticates the raw body with exactly the configured notification address", async () => {
  const receiverUrl = "https://webhook.site/webhooks"
  const secret = "signature-key"
  const body = Buffer.from('{"data":{"type":"webhooks","id":">id<"}}')
  const vendorSignature = "Cxt7+aTi4rKgcA0bC4g9EHdVtLSDWdqccmL5MvihU4U="
  const headers = new Headers({ "x-square-hmacsha256-signature": vendorSignature })
  const signed = { headers, body }
  assert.deepEqual(await verifyWebhook("square", signed, secret, { receiverUrl }), {
    ok: true, proof: "signature", event: null, id: null, account: null,
    claimed: { event: null, id: null }, payload: { data: { type: "webhooks", id: ">id<" } },
  })
  for (const address of [undefined, receiverUrl + "/", receiverUrl.replace("webhook.site", "other.example")]) {
    assert.deepEqual(await verifyWebhook("square", signed, secret, { receiverUrl: address }), {
      ok: false, reason: "signature",
    })
  }
  const tampered = new Headers({ "x-square-hmacsha256-signature": "changed" })
  for (const [request, key] of /** @type {Array<[{ headers: Headers, body: Buffer }, string]>} */ ([
    [{ headers: tampered, body }, secret],
    [{ headers, body: Buffer.concat([body, Buffer.from("\n")]) }, secret],
    [signed, "different-signature-key"],
  ])) {
    assert.deepEqual(await verifyWebhook("square", request, key, { receiverUrl }), {
      ok: false, reason: "signature",
    })
  }
  const generated = await signedRequest("square", body, secret, { receiverUrl })
  assert.equal(generated.headers.get("x-square-hmacsha256-signature"), vendorSignature)
  await assert.rejects(() => signedRequest("square", body, secret), /Missing signed webhook inputs/u)
})

// Razorpay signs event data in the JSON body. The delivery ID comes from a separate header.
test("Razorpay reports its authenticated event and leaves a caller-supplied delivery ID as a claim", async () => {
  const secret = "razorpay-fixture-secret"
  const request = await signedRequest("razorpay", '{"event":"payment.captured","created_at":1796641200}', secret)
  request.headers.set("X-Razorpay-Event-Id", "r1")
  const result = await verifyWebhook("razorpay", request, secret)
  assert.equal(result.ok, true)
  assert.equal(result.event, "payment.captured")
  assert.equal(result.id, null)
  assert.deepEqual(result.claimed, { event: null, id: "r1" })
  request.headers.set("X-Razorpay-Event-Id", "altered")
  assert.deepEqual(await verifyWebhook("razorpay", request, secret), {
    ...result, claimed: { event: null, id: "altered" },
  })
})

test("Customer.io retains SDK-compatible proof while requiring a configured freshness limit", async () => {
  const secret = "signing-secret"
  const nowMs = 1614265384000
  const fixture = '{"event_id":"abc","object_type":"email","metric":"delivered"}'
  const request = await signedRequest("customer-io", fixture, secret, { nowMs })
  assert.equal(request.headers.get("X-CIO-Signature"),
    "6f55cf23f9b73a2ff07733fe04421f64ce9ec5e409696edda6b2a80311944230")
  assert.deepEqual(await verifyWebhook("customer-io", request, secret, { nowMs }), {
    ok: false, reason: "timestamp",
  })
  assert.deepEqual(await verifyWebhook("customer-io", request, secret, {
    nowMs: nowMs + 61_000, timestampToleranceSeconds: 60,
  }), { ok: false, reason: "timestamp" })
})

test("Discourse signs its body and leaves delivery routing headers as claims", async () => {
  const { at, body, headers, secret } = examples.find(example => example.source === "discourse")
  const input = new TextEncoder().encode(body)
  const signedHeaders = new Headers(headers)
  const result = await verifyWebhook("discourse", { body: input, headers: signedHeaders }, secret, { nowMs: Date.parse(at) })
  assert.equal(result.ok, true)
  assert.deepEqual(result.claimed, { event: "post_created", id: "42" })
  assert.equal(result.event, null)
  assert.equal(result.id, null)
  signedHeaders.set("X-Discourse-Event", "post_destroyed")
  signedHeaders.set("X-Discourse-Event-Id", "43")
  assert.deepEqual(await verifyWebhook("discourse", { body: input, headers: signedHeaders }, secret, { nowMs: Date.parse(at) }), {
    ...result, claimed: { event: "post_destroyed", id: "43" },
  })
})
