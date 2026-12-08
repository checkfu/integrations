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

test("explicit signed integer metadata accepts only safe, positive JSON numbers", async () => {
  const fields = { event_account: "{body.workspace}", event_id: "{body.sequence}" }
  const numeric = definition({ ...fields, field_formats: { account: "positive_integer", id: "positive_integer" } })
  const accepted = await verify({ ...payload, workspace: 42, sequence: Number.MAX_SAFE_INTEGER }, numeric)
  assert.equal(accepted.ok, true)
  assert.equal(accepted.account, "42")
  assert.equal(accepted.id, String(Number.MAX_SAFE_INTEGER))
  for (const invalid of ["42", 0, -42, 1.5, Number.MAX_SAFE_INTEGER + 1, null, undefined]) {
    const result = await verify({ ...payload, workspace: invalid, sequence: invalid }, numeric)
    assert.equal(result.ok, true)
    assert.equal(result.account, null)
    assert.equal(result.id, null)
  }
  assert.equal((await verify({ ...payload, workspace: 42 }, definition(fields))).account, null)
})

test("integer metadata must be one fully signed JSON field", async () => {
  for (const fields of [
    { event_account: "{header.x-project}" },
    { event_account: "workspace-{body.workspace}" },
    { event_account: "{body.workspace}", body_formats: ["json", "form"] },
    { event_account: "{body.workspace}", verify: { type: "token", header: "x-project" } },
    { event_account: "{body.workspace}", more_verify: [{ type: "hmac_sha256", encoding: "hex",
      header: "x-hook-signature", header_format: "{signature}", signed_content: "{body.id}" }] },
  ]) {
    const source = definition({ require_equal: undefined, field_formats: { account: "positive_integer" }, ...fields })
    assert.deepEqual(await verify({ ...payload, workspace: 42 }, source), { ok: false, reason: "unknown_source" })
  }
})

test("signed batch items each normalize their own numeric account", async () => {
  const numericBatch = definition({
    batch: "body.events",
    event_type: "{event.kind}",
    event_id: "{event.id}",
    event_account: "{event.workspace}",
    field_formats: { account: "positive_integer" },
  })
  const result = await verify({ ...payload, events: [
    { kind: "first", id: "one", workspace: 42 },
    { kind: "second", id: "two", workspace: "42" },
  ] }, numericBatch)
  assert.equal(result.ok, true)
  assert.deepEqual(result.events.map(({ account }) => account), ["42", null])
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
