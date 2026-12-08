import assert from "node:assert/strict"
import { test } from "node:test"
import { sign } from "@octokit/webhooks-methods"
import github from "@checkfu/integrations/services/github"
import { verifyWebhook, webhookHeaders } from "@checkfu/integrations/webhooks"

const secret = "fixture-webhook-key"
const payload = { id: "evt-signed-12", action: "edited", repository: { id: 9 } }
const json = JSON.stringify(payload)
/** @type {import("@checkfu/integrations/validate").ServiceDefinition} */
const custom = {
  ...github,
  id: "private-service",
  name: "Private service",
  reference: {
    ...github.reference,
    surfaces: {
      events: {
        verify: {
          type: "hmac_sha256", encoding: "hex", header: "X-Private-Signature",
          header_format: "sha256={signature}", signed_content: "{body}",
        },
        event_type: "{header.X-Private-Event}",
        event_id: "{body.id}",
        event_account: "{header.X-Private-Account}",
      },
    },
  },
}

test("custom webhook definitions verify the raw body through the same HMAC interpreter", async () => {
  const headers = new Headers({
    "x-private-signature": await sign(secret, json),
    "x-private-event": "comment",
    "x-private-account": "unsigned-account",
  })
  const body = Buffer.from(json)
  assert.deepEqual([...webhookHeaders(custom)].sort(), ["x-private-event", "x-private-signature"])
  assert.deepEqual(await verifyWebhook(custom, { body, headers }, secret), {
    ok: true, proof: "signature", event: null, id: "evt-signed-12", account: null,
    claimed: { event: "comment", id: null }, payload,
  })
  assert.deepEqual(await verifyWebhook(custom, { body: Buffer.from(json + "\n"), headers }, secret), {
    ok: false, reason: "signature",
  })
})

test("custom definitions can be checked before saving and do not acquire vendor exceptions by ID", async () => {
  const { defineService, validateDefinition } = await import("@checkfu/integrations/validate")
  assert.equal(defineService(custom), custom)
  assert.deepEqual(validateDefinition(custom, { issues: true }), { ok: true, definition: custom })
  const bad = /** @type {any} */ (structuredClone(custom))
  bad.reference.surfaces.events.verify.signed_content = "{body.action}"
  assert.deepEqual(validateDefinition(bad, { issues: true }), {
    ok: false,
    issues: [{
      path: "reference.surfaces.events",
      message: "HMAC signed content must end in the exact body bytes",
    }],
  })
  assert.throws(() => defineService(bad), /exact body bytes/u)

  const body = Buffer.from(json)
  const headers = new Headers({ "x-private-signature": await sign(secret, json) })
  const reusedId = await verifyWebhook({ ...custom, id: "github" }, { body, headers }, secret)
  assert.deepEqual(reusedId, {
    ok: true, proof: "signature", event: null, id: "evt-signed-12", account: null,
    claimed: { event: null, id: null }, payload,
  })
})
