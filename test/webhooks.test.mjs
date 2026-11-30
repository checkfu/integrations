import assert from "node:assert/strict"
import { createHmac, randomBytes } from "node:crypto"
import { test } from "node:test"
import { readNotionChallenge, verifyNativeWebhook } from "@checkfu/integrations/webhooks"

const account = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
const eventId = "9fa2f7b0-26f9-4941-be94-229b12b4d5c0"
const secret = randomBytes(32).toString("base64url")
const now = 1_800_000_000_000

function signed(event, header, prefix = "sha256=") {
  const body = Buffer.from(JSON.stringify(event) + "\n")
  const mac = createHmac("sha256", secret).update(body).digest("hex")
  return { body, headers: new Headers({ [header]: prefix + mac }) }
}

test("GitHub matches the signed repository and event and ignores an altered delivery header", async () => {
  const { body, headers } = signed({ repository: { id: 2345 }, action: "opened", issue: { number: 1 } }, "x-hub-signature-256")
  const result = await verifyNativeWebhook("github", body, headers, secret)
  assert.deepEqual(result, { type: "event", id: headers.get("x-hub-signature-256").slice(7), account: "2345", event: "issues.opened" })
  headers.set("x-github-delivery", "a-different-id")
  headers.set("x-github-event", "pull_request")
  assert.deepEqual(await verifyNativeWebhook("github", body, headers, secret), result)
  assert.deepEqual(await verifyNativeWebhook("github", body.subarray(0, -1), headers, secret), { type: "invalid" })
})

test("Linear checks the signed timestamp but keeps one identity when the same event is resent", async () => {
  const event = { type: "Issue", action: "update", organizationId: account, data: { id: eventId } }
  const first = signed({ ...event, webhookTimestamp: now }, "linear-signature", "")
  const retry = signed({ ...event, webhookTimestamp: now + 1_000 }, "linear-signature", "")
  const result = await verifyNativeWebhook("linear", first.body, first.headers, secret, now)
  assert.equal(result.event, "Issue.update")
  assert.equal(result.account, account)
  assert.deepEqual(await verifyNativeWebhook("linear", retry.body, retry.headers, secret, now + 1_000), result)
  assert.deepEqual(await verifyNativeWebhook("linear", first.body, first.headers, secret, now + 61_000), { type: "invalid" })
})

test("Notion setup recognizes only the challenge and events require its verification token", async () => {
  assert.equal(readNotionChallenge(Buffer.from(JSON.stringify({ verification_token: secret }))), secret)
  assert.equal(readNotionChallenge(Buffer.from(JSON.stringify({ verification_token: secret, id: eventId }))), null)
  const { body, headers } = signed({ type: "page.content_updated", id: eventId, workspace_id: account, data: { title: "café" } }, "x-notion-signature")
  assert.deepEqual(await verifyNativeWebhook("notion", body, headers, secret), {
    type: "event", id: eventId, account, event: "page.content_updated",
  })
  assert.deepEqual(await verifyNativeWebhook("notion", body, headers, "incorrect"), { type: "invalid" })
})
