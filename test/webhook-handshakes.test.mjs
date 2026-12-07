import assert from "node:assert/strict"
import { test } from "node:test"
import { signedRequest } from "@checkfu/integrations/testing"
import { allWebhookHeaders, setupSteps, webhookHandshake, webhookHeaders } from "@checkfu/integrations/webhooks"

const body = value => new TextEncoder().encode(JSON.stringify(value))
const incoming = (value, method = "POST") => ({ body: body(value), headers: new Headers(), method })

test("a one-time capture matches a strict body and never treats a delivery as setup", async () => {
  const secret = "notion_fixture_only_12345"
  const value = { verification_token: secret }
  assert.deepEqual(await webhookHandshake("notion", incoming(value)), { secret })
  assert.equal(await webhookHandshake("notion", incoming(value, "GET")), null)
  assert.equal(await webhookHandshake("notion", incoming({ ...value, type: "page.created" })), null)
  assert.equal(await webhookHandshake("notion", incoming({ verification_token: "space separated fixture" })), null)
  const signedCapture = {
    ...incoming(value), headers: new Headers({ "x-notion-signature": "sha256=fixture" }),
  }
  assert.equal(await webhookHandshake("notion", signedCapture), null)
  assert.equal(await webhookHandshake("toString", incoming(value)), null)
})

test("challenge responses require a vendor signature and use the exact signed challenge", async () => {
  const nowMs = 1_600_000_000_000
  const key = "slack fixture challenge secret"
  const challenge = { type: "url_verification", challenge: "challenge from fixture" }
  const request = { ...(await signedRequest("slack", body(challenge), key, { nowMs })), method: "POST" }
  assert.deepEqual(await webhookHandshake("slack", request, key, { nowMs }), {
    respond: { status: 200, headers: { "Content-Type": "text/plain" }, body: challenge.challenge },
  })
  assert.equal(await webhookHandshake("slack", request, "wrong fixture secret", { nowMs }), null)
  assert.equal(await webhookHandshake("slack", request, key, { nowMs: nowMs + 301_000 }), null)
  assert.equal(await webhookHandshake("slack", { ...request, body: body({ ...challenge, challenge: "changed" }) }, key, { nowMs }), null)
  assert.equal(await webhookHandshake("slack", incoming(challenge), key, { nowMs }), null)
})

test("read headers and setup instructions are derived from the definitions", () => {
  assert.deepEqual(webhookHeaders("slack"), ["x-slack-signature", "x-slack-request-timestamp"])
  assert.ok(webhookHeaders("github").includes("x-github-event"))
  assert.deepEqual(webhookHeaders("constructor"), [])
  assert.ok(allWebhookHeaders.includes("webhook-signature"))
  assert.equal(new Set(allWebhookHeaders).size, allWebhookHeaders.length)
  const url = "https://host.example/incoming"
  assert.ok(setupSteps("slack", { url }).some(step => step.includes(url)))
  assert.ok(setupSteps("notion", { url }).some(step => step.includes(url)))
  assert.deepEqual(setupSteps("__proto__", { url }), [])
})
