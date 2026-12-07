import assert from "node:assert/strict"
import { test } from "node:test"
import { sign } from "@octokit/webhooks-methods"
import { webhooks, verifyWebhook } from "@checkfu/integrations/webhooks"

test("compiled HMAC plans come from each source's verification definition", async () => {
  assert.equal(webhooks.github.verify[0].header, "X-Hub-Signature-256")
  assert.equal(webhooks.linear.verify[0].timestamp.value, "{body.webhookTimestamp}")
  assert.equal(webhooks.polar.verify.length, 2)

  const secret = "example-github-webhook-secret"
  const json = '{"repository":{"id":9},"action":"opened","issue":{"number":1}}\n'
  const signature = await sign(secret, json)
  const headers = new Headers({ "x-hub-signature-256": signature })
  const body = Buffer.from(json)
  assert.equal((await verifyWebhook("github", { headers, body }, secret)).event, "issues.opened")
  headers.set("x-hub-signature-256", signature + ", " + signature)
  assert.deepEqual(await verifyWebhook("github", { headers, body }, secret), { ok: false, reason: "signature" })
})

test("compiled metadata classifies unsigned headers as claims", () => {
  assert.equal(webhooks.github.fields.claimedEvent, "{header.X-GitHub-Event}")
  assert.equal(webhooks.github.fields.event, undefined)
  assert.equal(webhooks.github.fields.claimedId, "{header.X-GitHub-Delivery}")
  assert.equal(webhooks.resend.fields.id, "{header.svix-id}")
  assert.equal(webhooks.polar.fields.id, "{header.webhook-id}")
  assert.equal(webhooks.notion.fields.account, "{body.workspace_id}")
})

test("the compiler rejects unsigned timestamps and unconstrained signed headers", async () => {
  const { webhookPlan } = await import("../scripts/webhook-plans.mjs")
  const sample = (options) => ({
    name: "Example",
    surfaces: { webhook: { setup: "import" } },
    reference: { surfaces: { events: {
      event_id: "{header.x-unbound}",
      event_account: "{header.x-account}",
      verify: { type: "hmac_sha256", encoding: "hex", header: "x-signature", header_format: "{signature}", ...options },
    } } },
  })
  assert.throws(() => webhookPlan("example", sample({
    signed_content: "{body}", timestamp: { value: "{header.x-timestamp}", unit: "s", tolerance_seconds: 300 },
  })), /Timestamp must be covered/u)
  assert.throws(() => webhookPlan("example", sample({
    signed_content: "{header.x-unbound}{body}",
  })), /constrained delivery ID/u)
  assert.deepEqual(webhookPlan("example", sample({ signed_content: "{body}" })).fields, {
    claimedId: "{header.x-unbound}",
  })
})
