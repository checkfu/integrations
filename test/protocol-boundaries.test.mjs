import assert from "node:assert/strict"
import { createHmac, generateKeyPairSync, randomBytes, sign } from "node:crypto"
import { test } from "node:test"
import { discordReplyRequest, verifyDiscordInteraction } from "@checkfu/integrations/channels"
import { verifyWebhookDelivery } from "@checkfu/integrations/triggers"
import { readNotionChallenge, verifyNativeWebhook, webhooks } from "@checkfu/integrations/webhooks"

const now = 1_800_000_000_000
const json = value => Buffer.from(JSON.stringify(value) + "\n")
const body = json({ text: "café" })
const account = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
const eventId = "9fa2f7b0-26f9-4941-be94-229b12b4d5c0"
const secret = randomBytes(32).toString("base64url")
const wrongSecret = randomBytes(32).toString("base64url")
const native = {
  github: {
    header: "x-hub-signature-256", prefix: "sha256=", account: "2345",
    events: Object.fromEntries(["issues", "pull_request"].flatMap(entity =>
      ["opened", "closed"].map(action => [
        `${entity}.${action}`,
        { repository: { id: 2345 }, action, [entity === "issues" ? "issue" : entity]: { number: 1 } },
      ]),
    )),
  },
  linear: {
    header: "linear-signature", prefix: "", account,
    events: Object.fromEntries(["create", "update"].map(action => [
      `Issue.${action}`,
      { type: "Issue", action, organizationId: account, webhookTimestamp: now, data: { id: eventId } },
    ])),
  },
  notion: {
    header: "x-notion-signature", prefix: "sha256=", account,
    events: Object.fromEntries(["page.created", "page.content_updated"].map(type => [
      type, { type, id: eventId, workspace_id: account },
    ])),
  },
}

function nativeReceipt(source, bytes, edit = () => {}, verifySecret = secret) {
  const { header, prefix } = native[source]
  const mac = createHmac("sha256", secret).update(bytes).digest("hex")
  const headers = new Headers({ [header]: prefix + mac })
  edit(headers, header, prefix, mac)
  return verifyNativeWebhook(source, bytes, headers, verifySecret, now)
}

for (const [source, fixture] of Object.entries(native)) {
  test(`${source} rejects authenticated bodies that are not UTF-8 JSON objects`, async t => {
    for (const [name, bytes] of [
      ["invalid JSON", Buffer.from("{")],
      ["invalid UTF-8 in a JSON string", Buffer.from([34, 255, 34])],
      ["array", json([])],
      ["primitive", json(7)],
    ]) {
      await t.test(name, async () => assert.deepEqual(await nativeReceipt(source, bytes), { type: "invalid" }))
    }
  })

  test(`${source} fails closed on malformed signatures and wrong keys`, async t => {
    const bytes = json(Object.values(fixture.events)[0])
    for (const [name, edit, verifySecret] of [
      ["missing header", (headers, header) => headers.delete(header)],
      ["non-hex signature", (headers, header, prefix) => headers.set(header, prefix + "z".repeat(64))],
      ["short signature", (headers, header, prefix) => headers.set(header, prefix + "00")],
      ["wrong format", (headers, header, prefix, mac) => headers.set(header, "sha1=" + mac)],
      ["empty secret", () => {}, ""],
      ["different secret", () => {}, wrongSecret],
    ]) {
      await t.test(name, async () =>
        assert.deepEqual(await nativeReceipt(source, bytes, edit, verifySecret), { type: "invalid" }))
    }
  })

  test(`${source} routes every advertised native event`, async t => {
    assert.deepEqual(Object.keys(fixture.events).sort(), [...webhooks[source].events].sort())
    for (const [event, payload] of Object.entries(fixture.events)) {
      await t.test(event, async () => {
        const receipt = await nativeReceipt(source, json(payload))
        assert.equal(receipt.type, "event")
        assert.equal(receipt.account, fixture.account)
        assert.equal(receipt.event, event)
        assert.match(receipt.id, source === "notion" ? /^[\da-f-]{36}$/u : /^[\da-f]{64}$/u)
      })
    }
  })
}

test("authenticated events outside the native routing contract are ignored", async t => {
  const github = native.github.events["issues.opened"]
  const linear = native.linear.events["Issue.create"]
  const notion = native.notion.events["page.created"]
  const cases = {
    github: [
      ["missing repository", { repository: undefined }],
      ["missing repository ID", { repository: {} }],
      ["nonpositive repository ID", { repository: { id: 0 } }],
      ["unsafe repository ID", { repository: { id: Number.MAX_SAFE_INTEGER + 1 } }],
      ["unsupported action", { action: "reopened" }],
      ["unsupported entity", { issue: undefined, comment: {} }],
    ],
    linear: [
      ["unsupported type", { type: "Comment" }],
      ["unsupported action", { action: "remove" }],
      ["malformed organization ID", { organizationId: "not-a-uuid" }],
    ],
    notion: [
      ["unsupported event", { type: "page.deleted" }],
      ["malformed event ID", { id: "not-a-uuid" }],
      ["malformed workspace ID", { workspace_id: "not-a-uuid" }],
    ],
  }
  for (const [source, fixture] of Object.entries({ github, linear, notion })) {
    for (const [name, changes] of cases[source]) {
      await t.test(`${source} ${name}`, async () =>
        assert.deepEqual(await nativeReceipt(source, json({ ...fixture, ...changes })), { type: "ignored" }))
    }
  }
})

test("Linear checks signed millisecond freshness before routing", async t => {
  const fixture = native.linear.events["Issue.create"]
  for (const offset of [-60_001, -60_000, 60_000, 60_001]) {
    await t.test(String(offset), async () => {
      const receipt = await nativeReceipt("linear", json({ ...fixture, webhookTimestamp: now + offset }))
      assert.equal(receipt.type, Math.abs(offset) === 60_000 ? "event" : "invalid")
    })
  }
  for (const webhookTimestamp of [undefined, now - 0.5, String(now), now + 60_001]) {
    assert.deepEqual(await nativeReceipt("linear", json({
      ...fixture, type: "Comment", webhookTimestamp,
    })), { type: "invalid" })
  }
})

const webhookKey = randomBytes(32)
const webhookSecret = key => "whsec_" + key.toString("base64")
const timestamp = String(now / 1000)
function standardHeaders(time, key = webhookKey) {
  const mac = createHmac("sha256", key).update(`receipt.${time}.`).update(body).digest("base64")
  return new Headers({
    "webhook-id": "receipt", "webhook-timestamp": time, "webhook-signature": "v1," + mac,
  })
}

const discordKeys = generateKeyPairSync("ed25519")
const publicHex = key => key.export({ format: "der", type: "spki" }).subarray(-32).toString("hex")
const discordKey = publicHex(discordKeys.publicKey)
function discordHeaders(time) {
  const mac = sign(null, Buffer.concat([Buffer.from(time), body]), discordKeys.privateKey)
  return new Headers({ "x-signature-timestamp": time, "x-signature-ed25519": mac.toString("hex") })
}

test("Standard Webhooks and Discord enforce both 300-second edges", async t => {
  for (const offset of [-301, -300, 300, 301]) {
    await t.test(String(offset), async () => {
      const time = String(now / 1000 + offset)
      const fresh = Math.abs(offset) === 300
      assert.equal(await verifyWebhookDelivery(body, standardHeaders(time), webhookSecret(webhookKey), now),
        fresh ? "receipt" : null)
      assert.equal(await verifyDiscordInteraction(body, discordHeaders(time), discordKey, now), fresh)
    })
  }
  assert.equal(await verifyWebhookDelivery(body, standardHeaders("invalid"), webhookSecret(webhookKey), now), null)
  assert.equal(await verifyDiscordInteraction(body, discordHeaders("invalid"), discordKey, now), false)
})

test("Standard Webhooks validates headers, key length, and versioned signatures", async () => {
  for (const name of ["webhook-id", "webhook-timestamp", "webhook-signature"]) {
    const headers = standardHeaders(timestamp)
    headers.delete(name)
    assert.equal(await verifyWebhookDelivery(body, headers, webhookSecret(webhookKey), now), null)
  }
  for (const keyLength of [23, 24, 64, 65]) {
    const key = randomBytes(keyLength)
    assert.equal(await verifyWebhookDelivery(body, standardHeaders(timestamp, key), webhookSecret(key), now),
      keyLength === 24 || keyLength === 64 ? "receipt" : null)
  }
  for (const invalidSecret of ["prefix_" + webhookKey.toString("base64"), "whsec_!!!"]) {
    assert.equal(await verifyWebhookDelivery(body, standardHeaders(timestamp), invalidSecret, now), null)
  }
  const headers = standardHeaders(timestamp)
  const valid = headers.get("webhook-signature")
  headers.set("webhook-signature", "v2,ignored v1,!!! v1,AA==")
  assert.equal(await verifyWebhookDelivery(body, headers, webhookSecret(webhookKey), now), null)
  headers.set("webhook-signature", headers.get("webhook-signature") + " " + valid)
  assert.equal(await verifyWebhookDelivery(body, headers, webhookSecret(webhookKey), now), "receipt")
})

test("Discord declines absent or malformed metadata and a different valid key", async () => {
  for (const name of ["x-signature-timestamp", "x-signature-ed25519"]) {
    const headers = discordHeaders(timestamp)
    headers.delete(name)
    assert.equal(await verifyDiscordInteraction(body, headers, discordKey, now), false)
  }
  for (const signature of ["aa", "z".repeat(128)]) {
    const headers = discordHeaders(timestamp)
    headers.set("x-signature-ed25519", signature)
    assert.equal(await verifyDiscordInteraction(body, headers, discordKey, now), false)
  }
  for (const key of ["00", "z".repeat(64), publicHex(generateKeyPairSync("ed25519").publicKey)]) {
    assert.equal(await verifyDiscordInteraction(body, discordHeaders(timestamp), key, now), false)
  }
})

test("Notion accepts an isolated challenge with a token within the supported length", () => {
  for (const length of [19, 20, 512, 513]) {
    const token = randomBytes(length).toString("base64url").slice(0, length)
    assert.equal(readNotionChallenge(json({ verification_token: token })), length === 20 || length === 512 ? token : null)
  }
  const token = randomBytes(32).toString("base64url")
  for (const payload of [{ verification_token: token, extra: true }, { verification_token: 42 }]) {
    assert.equal(readNotionChallenge(json(payload)), null)
  }
})

test("Discord reply truncation preserves Unicode and suppresses parsed mentions", async () => {
  for (const [reply, expected] of [
    ["a".repeat(1997) + "😀", "a".repeat(1997) + "😀"],
    ["a".repeat(1998) + "😀", "a".repeat(1998) + "😀"],
    ["a".repeat(1998) + "😀!", "a".repeat(1998) + "…"],
    ["a".repeat(1999) + "😀", "a".repeat(1999) + "…"],
  ]) {
    const request = discordReplyRequest("123", "fixture", reply)
    assert.equal(request.redirect, "manual")
    const { content, allowed_mentions } = await request.json()
    assert.equal(content, expected)
    assert.ok(content.length <= 2000 && content.isWellFormed())
    assert.deepEqual(allowed_mentions, { parse: [] })
  }
})
