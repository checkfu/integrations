import assert from "node:assert/strict"
import { test } from "node:test"
import { signedRequest } from "@checkfu/integrations/testing"
import { verifyWebhook, webhookHeaders } from "@checkfu/integrations/webhooks"
import { verifySharedToken } from "../dist/webhook-token.js"
import { webhookPlan } from "../dist/webhook-plan.js"

const telegramTokenHeader = "x-telegram-bot-api-secret-token"
const secret = "test_telegram_receiver_token"
// Telegram documents the token header under setWebhook and this update in its delivery guide.
// https://core.telegram.org/bots/api#setwebhook
// https://core.telegram.org/bots/webhooks#testing-your-bot-with-updates
const payload = {
  update_id: 10000,
  message: {
    date: 1441645532,
    chat: { id: 1111111, type: "private" },
    message_id: 1365,
    text: "/start",
  },
}

const delivered = (body, token = secret) => ({
  headers: new Headers(token === null ? {} : { [telegramTokenHeader]: token }),
  body: Buffer.from(JSON.stringify(body)),
})

test("Telegram shared-token proof keeps delivery fields as claims", async () => {
  assert.ok(webhookHeaders("telegram").includes(telegramTokenHeader))
  const expected = {
    ok: true,
    proof: "shared_token",
    id: null,
    event: null,
    account: null,
    claimed: { id: "10000", event: "message" },
    payload,
  }
  assert.deepEqual(await verifyWebhook("telegram", delivered(payload), ["old_receiver_token", secret]), expected)
  const changed = { update_id: 10001, edited_message: payload.message }
  assert.deepEqual(await verifyWebhook("telegram", delivered(changed), secret), {
    ...expected,
    payload: changed,
    claimed: { id: "10001", event: "edited_message" },
  })
  const ambiguous = { ...payload, edited_message: payload.message }
  const result = await verifyWebhook("telegram", delivered(ambiguous), secret)
  assert.equal(result.claimed?.event, null)
})

test("Telegram refuses absent, changed, duplicated or oversized token proofs", async () => {
  for (const value of [null, "changed_receiver_token", `${secret}, ${secret}`, "x".repeat(257)]) {
    assert.deepEqual(await verifyWebhook("telegram", delivered(payload, value), secret), {
      ok: false,
      reason: "signature",
    })
  }
  assert.deepEqual(await verifyWebhook("telegram", delivered(payload, "x".repeat(257)), "x".repeat(257)), {
    ok: false,
    reason: "secret",
  })
  await assert.rejects(signedRequest("telegram", JSON.stringify(payload), secret), /shared token/u)
})

test("a token in the JSON body cannot appear in a generated claim", async () => {
  const source = event_type => ({
    name: "Example",
    surfaces: { webhook: { setup: "import" } },
    reference: {
      surfaces: {
        events: {
          verify: { type: "token", body_field: "secret" },
          event_type,
        },
      },
    },
  })
  assert.throws(() => webhookPlan("example", source("{body.secret}")), /exclude the token/u)
  const plan = webhookPlan("example", source("{body.action}"))
  assert.deepEqual(plan.fields, { claimedEvent: "{body.action}" })
  assert.deepEqual(await verifySharedToken(plan.sharedToken, new Headers(), { secret }, secret), { signature: null })
  assert.equal(await verifySharedToken(plan.sharedToken, new Headers(), { action: secret }, secret), "signature")
})

// Hugging Face documents the token, delivery header, and the repo.content event in the Hub guide.
// https://huggingface.co/docs/hub/en/webhooks#webhook-secret
// https://huggingface.co/docs/hub/en/webhooks#event
// https://huggingface.co/docs/hub/en/webhooks#delivery-and-retries
test("Hugging Face proves receiver token possession and marks event metadata as untrusted", async () => {
  const hubSecret = "test_hub_receiver_secret"
  const event = { event: { action: "update", scope: "repo.content" }, webhook: { version: 3 } }
  const request = (payload, token, deliveryId = "delivery-fixture") => ({
    body: Buffer.from(JSON.stringify(payload)),
    headers: new Headers({
      "content-type": "application/json",
      "Webhook-Id": deliveryId,
      ...(token === null ? {} : { "X-Webhook-Secret": token }),
    }),
  })
  const proof = {
    ok: true,
    proof: "shared_token",
    id: null,
    event: null,
    account: null,
  }
  assert.ok(webhookHeaders("hugging-face").includes("x-webhook-secret"))
  assert.deepEqual(await verifyWebhook("hugging-face", request(event, hubSecret), hubSecret), {
    ...proof,
    claimed: { id: "delivery-fixture", event: "update.repo.content" },
    payload: event,
  })
  const changed = { ...event, event: { action: "delete", scope: "repo" } }
  assert.deepEqual(await verifyWebhook("hugging-face", request(changed, hubSecret, "unproven-id"), hubSecret), {
    ...proof,
    claimed: { id: "unproven-id", event: "delete.repo" },
    payload: changed,
  })
  for (const token of [null, "different", `${hubSecret}, ${hubSecret}`]) {
    assert.deepEqual(await verifyWebhook("hugging-face", request(event, token), hubSecret), {
      ok: false,
      reason: "signature",
    })
  }
})
