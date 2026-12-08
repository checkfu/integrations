import assert from "node:assert/strict"
import { test } from "node:test"
import { Webhook } from "standardwebhooks"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const secret = "whsec_" + Buffer.alloc(32, 6).toString("base64")
const nowMs = Date.parse("2026-12-07T00:00:00Z")
const delivery = "event_one"
const project = "project_one"
const payload = { id: delivery, type: "message.received", projectId: project, data: { projectId: project } }
const signing = new Webhook(secret)

function definition(overrides = {}) {
  return {
    id: "application-test",
    name: "Application test",
    surfaces: { webhook: { setup: "import" } },
    reference: { surfaces: { events: {
      verify: { type: "standard_webhooks" },
      event_type: "{body.type}",
      event_id: "{body.id}",
      require_equal: [
        ["{header.webhook-id}", "{body.id}"],
        ["{body.projectId}", "{body.data.projectId}"],
      ],
      ...overrides,
    } } },
  }
}

async function verify(event, source = definition()) {
  const raw = JSON.stringify(event)
  const headers = new Headers({
    "webhook-id": delivery,
    "webhook-timestamp": String(nowMs / 1000),
    "webhook-signature": signing.sign(delivery, new Date(nowMs), raw),
    "x-project": project,
  })
  return verifyWebhook(source, { headers, body: Buffer.from(raw) }, secret, { nowMs })
}

test("signed header and body coordinates must match before routing an event", async () => {
  const valid = await verify(payload)
  assert.equal(valid.ok, true)
  assert.equal(valid.id, delivery)

  for (const mismatched of [
    { ...payload, id: "event_two" },
    { ...payload, data: { projectId: "project_two" } },
    { ...payload, projectId: undefined, data: {} },
  ]) {
    assert.deepEqual(await verify(mismatched), { ok: false, reason: "claims" })
  }
})

test("an unsigned header and a partial verifier cannot authorize an equality condition", async () => {
  for (const events of [
    { require_equal: [["{header.x-project}", "{body.projectId}"]] },
    { require_equal: [["{body.projectId}", "project_one"]] },
    { verify: { type: "token", header: "x-project" } },
  ]) {
    assert.deepEqual(await verify(payload, definition(events)), { ok: false, reason: "unknown_source" })
  }
})

test("a signed event falls back only to another signed field", async () => {
  const withFallback = definition({ event_type_fallback: "{body.action}" })
  const alternative = { ...payload, type: undefined, action: "membership_created" }
  const selected = await verify(alternative, withFallback)
  assert.equal(selected.ok, true)
  assert.equal(selected.event, "membership_created")
  assert.equal((await verify({ ...alternative, type: "push" }, withFallback)).event, "push")
  assert.equal((await verify({ ...alternative, action: undefined }, withFallback)).event, null)

  const refused = { ok: false, reason: "unknown_source" }
  assert.deepEqual(await verify(alternative, definition({ event_type_fallback: "{header.x-project}" })), refused)
  assert.deepEqual(await verify(alternative, definition({
    event_type: "{header.x-project}", event_type_fallback: "{body.action}",
  })), refused)
})
