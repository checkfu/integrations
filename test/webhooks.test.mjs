import assert from "node:assert/strict"
import { createHmac, randomBytes } from "node:crypto"
import { test } from "node:test"
import { readNotionChallenge, verifyNativeWebhook, webhooks, WEBHOOK_ENDPOINT_ACCOUNT } from "@checkfu/integrations/webhooks"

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

const paymentSecret = "whsec_example_stripe_endpoint_secret"
const paddleSecret = "pdl_ntfset_example_paddle_endpoint_secret"
const standardKey = randomBytes(32)
const standardSecret = "whsec_" + standardKey.toString("base64")

function signEndpoint(spec, event, id, at) {
  const time = String(Math.floor(at / 1000))
  const body = Buffer.from(JSON.stringify(event) + "\n")
  const prefix = spec.prefix
  if (prefix !== undefined) {
    const mac = createHmac("sha256", spec.key).update(`${id}.${time}.`).update(body).digest("base64")
    return { body, headers: new Headers({
      [prefix + "id"]: id,
      [prefix + "timestamp"]: time,
      [prefix + "signature"]: "v1,invalid v1," + mac,
    }) }
  }
  const mac = createHmac("sha256", spec.secret).update(time + spec.join).update(body).digest("hex")
  return { body, headers: new Headers({
    [spec.header]: [spec.time + "=" + time, spec.scheme + "=invalid", spec.scheme + "=" + mac]
      .join(spec.separator),
  }) }
}

const newSources = [
  { source: "clerk", prefix: "svix-", secret: standardSecret, key: standardKey },
  { source: "resend", prefix: "svix-", secret: standardSecret, key: standardKey },
  { source: "polar", prefix: "webhook-", secret: standardSecret, key: standardKey },
  { source: "polar", prefix: "webhook-", secret: standardSecret, key: standardSecret, legacy: true },
  { source: "stripe", secret: paymentSecret, header: "stripe-signature", time: "t", scheme: "v1", join: ".", separator: "," },
  { source: "paddle", secret: paddleSecret, header: "paddle-signature", time: "ts", scheme: "h1", join: ":", separator: ";" },
]

for (const spec of newSources) {
  test(`${spec.source}${spec.legacy ? " legacy" : ""} verifies the advertised events and preserves signed delivery identity`, async () => {
    const id = "evt_01hv8x2axb33yr5y238zfwcn5p"
    const payload = event => spec.source === "paddle"
      ? { event_type: event, event_id: id, data: { name: "Café" } }
      : { type: event, id: spec.prefix === undefined ? id : "different_body_id", data: { name: "Café" } }
    const events = webhooks[spec.source].events
    for (const event of events) {
      const { body, headers } = signEndpoint(spec, payload(event), id, now)
      const read = (props = {}) => verifyNativeWebhook(
        spec.source, props.body ?? body, props.headers ?? headers, props.secret ?? spec.secret, props.now ?? now,
      )
      const receipt = { type: "event", id, account: WEBHOOK_ENDPOINT_ACCOUNT, event }
      assert.deepEqual(await read(), receipt)
      const retry = signEndpoint(spec, payload(event), id, now + 1_000)
      assert.deepEqual(await read({ headers: retry.headers, now: now + 1_000 }), receipt)
      assert.deepEqual(await read({ body: body.subarray(0, -1) }), { type: "invalid" })
      assert.deepEqual(await read({ secret: "whsec_incorrect_endpoint_secret" }), { type: "invalid" })
      const maxAge = spec.source === "paddle" ? 5_000 : 300_000
      assert.deepEqual(await read({ now: now - maxAge - 1 }), { type: "invalid" })
      assert.deepEqual(await read({ now: now + maxAge + 1_000 }), { type: "invalid" })
      if (spec.prefix !== undefined) {
        headers.set(spec.prefix + "id", "unverified")
        assert.deepEqual(await read(), { type: "invalid" })
      }
    }
    const other = signEndpoint(spec, payload("other.event"), id, now)
    assert.deepEqual(await verifyNativeWebhook(spec.source, other.body, other.headers, spec.secret, now), {
      type: "ignored",
    })
  })
}
