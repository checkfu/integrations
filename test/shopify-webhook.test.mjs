import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import "@shopify/shopify-api/adapters/web-api"
import { ApiVersion, shopifyApi } from "@shopify/shopify-api"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const secret = "integration fixture only"
const body = '{"id": 91, "title":"Café"}\n'
const signature = createHmac("sha256", secret).update(body).digest("base64")
const headers = new Headers({
  "x-shopify-hmac-sha256": signature,
  "x-shopify-topic": "products/update",
  "x-shopify-webhook-id": "fixture-delivery",
  "x-shopify-shop-domain": "fixture.myshopify.com",
  "x-shopify-api-version": "2026-10",
})

const verify = (rawBody, requestHeaders, key = secret) =>
  verifyWebhook("shopify", { body: Buffer.from(rawBody), headers: requestHeaders }, key)

test("Shopify's SDK and the catalog verify exact webhook bytes", async () => {
  const sdk = shopifyApi({
    apiKey: "integration fixture",
    apiSecretKey: secret,
    apiVersion: ApiVersion.October26,
    hostName: "receiver.example",
    isEmbeddedApp: false,
  })
  const fromSdk = (rawBody, requestHeaders) => sdk.webhooks.validate({
    rawBody, rawRequest: new Request("https://receiver.example/events", { method: "POST", headers: requestHeaders }),
  })
  assert.equal((await fromSdk(body, headers)).valid, true)
  assert.equal((await fromSdk(body.trimEnd(), headers)).valid, false)
  const tampered = new Headers(headers)
  tampered.set("x-shopify-hmac-sha256", signature.replace(/^./u, signature.startsWith("A") ? "B" : "A"))
  assert.equal((await fromSdk(body, tampered)).valid, false)

  for (const [rawBody, requestHeaders, key] of /** @type {Array<[string, Headers, string]>} */ ([
    [body.trimEnd(), headers, secret],
    [body, tampered, secret],
    [body, headers, "wrong fixture"],
  ])) {
    assert.equal((await verify(rawBody, requestHeaders, key)).ok, false)
  }
  const relayed = new Headers(headers)
  relayed.set("x-shopify-topic", "orders/create")
  relayed.set("x-shopify-webhook-id", "rewritten")
  for (const [requestHeaders, event, id] of [[headers, "products/update", "fixture-delivery"], [relayed, "orders/create", "rewritten"]]) {
    const verified = await verify(body, requestHeaders)
    assert.equal(verified.ok, true)
    assert.equal(verified.event, null)
    assert.equal(verified.id, null)
    assert.equal(verified.account, null)
    assert.deepEqual(verified.claimed, { event, id })
  }
})
