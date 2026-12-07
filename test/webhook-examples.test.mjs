import assert from "node:assert/strict"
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

for (const { source, at, name, secret, headers: sampleHeaders, body: sampleBody, expected } of examples) {
  test(`${source}: ${name} agrees with the vendor example and refuses changes`, async () => {
    const headers = new Headers(sampleHeaders)
    const body = Buffer.from(sampleBody)
    const nowMs = Date.parse(at)
    const spec = webhooks[source].verify[0]
    assert.ok(spec.header)
    const result = await verifyWebhook(source, { headers, body }, secret, { nowMs })
    assert.equal(result.ok, true)
    assert.deepEqual({ proof: result.proof, event: result.event, id: result.id, account: result.account }, expected)

    const changedHeaders = new Headers(headers)
    changedHeaders.set(spec.header, headers.get(spec.header) + "tampered")
    for (const [request, key] of [
      [{ headers: changedHeaders, body }, secret],
      [{ headers, body: Buffer.concat([body, Buffer.from("\n")]) }, secret],
      [{ headers, body }, secret + "tampered"],
    ]) {
      assert.equal((await verifyWebhook(source, request, key, { nowMs })).ok, false)
    }
    const tolerance = spec.timestamp?.tolerance_seconds ?? spec.tolerance_seconds
    if (typeof tolerance === "number") {
      assert.deepEqual(await verifyWebhook(source, { headers, body }, secret, { nowMs: nowMs + (tolerance + 1) * 1000 }), {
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
