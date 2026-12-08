import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { readSubscription, subscribeRequest, unsubscribeRequest } from "@checkfu/integrations/subscriptions"
import { verifyWebhook } from "@checkfu/integrations/webhooks"
import typeform from "@checkfu/integrations/services/typeform"

// The signing algorithm and response example are independent first-party references.
// https://www.typeform.com/developers/webhooks/secure-your-webhooks/
// https://www.typeform.com/developers/webhooks/example-payload/
test("Typeform verifies the original request bytes and reports the signed form identity", async () => {
  const secret = "typeform-receiver-fixture"
  const payload = {
    event_id: "LtWXD3crgy",
    event_type: "form_response",
    form_response: { form_id: "lT4Z3j", submitted_at: "2018-01-18T18:17:02Z" },
  }
  const body = Buffer.from(JSON.stringify(payload, null, 2) + "\n")
  const digest = createHmac("sha256", secret).update(body).digest("base64")
  const headers = new Headers({ "Typeform-Signature": `sha256=${digest}` })
  assert.deepEqual(await verifyWebhook("typeform", { headers, body }, secret), {
    ok: true,
    proof: "signature",
    event: "form_response",
    id: "LtWXD3crgy",
    account: "lT4Z3j",
    claimed: { event: null, id: null },
    payload,
  })
  assert.deepEqual(await verifyWebhook("typeform", { headers, body: body.subarray(0, -1) }, secret), {
    ok: false,
    reason: "signature",
  })
  headers.set("Typeform-Signature", digest)
  assert.deepEqual(await verifyWebhook("typeform", { headers, body }, secret), {
    ok: false,
    reason: "signature",
  })
})

// https://www.typeform.com/developers/webhooks/reference/create-or-update-webhook/
// https://www.typeform.com/developers/webhooks/reference/delete-webhook/
test("Typeform reads an active HTTPS receipt and removes the hook by tag", async () => {
  const endpoint = "https://test.com/"
  const inputs = { form_id: "abc123", tag: "phoenix" }
  const secret = "typeform-receiver-fixture"
  const { request, credential } = subscribeRequest("typeform", {
    url: endpoint,
    inputs,
    secret,
    events: ["form_response"],
  })
  assert.equal(credential, "token")
  assert.equal(request.method, "PUT")
  assert.equal(request.url, "https://api.typeform.com/forms/abc123/webhooks/phoenix")
  assert.equal(request.headers.has("authorization"), false)
  assert.deepEqual(await request.json(), {
    url: endpoint,
    enabled: true,
    secret,
    event_types: { form_response: true, form_response_partial: false },
  })
  const custom = structuredClone(typeform)
  const options = { url: endpoint, inputs, secret, events: ["form_response"] }
  assert.deepEqual(await subscribeRequest(custom, options).request.json(), {
    url: endpoint,
    enabled: true,
    secret,
    event_types: { form_response: true, form_response_partial: false },
  })
  for (const path of [undefined, "constructor.prototype.active", "enabled.flag"]) {
    custom.reference.surfaces.events.types[0].subscribe_as = path
    assert.throws(() => subscribeRequest(custom, options), /subscription event flag/u)
  }

  const response = { enabled: true, verify_ssl: true, id: "yRtagDm8AT", tag: "phoenix" }
  const receipt = await readSubscription("typeform", Response.json(response))
  assert.deepEqual(receipt, { id: "phoenix", secret: null, expiresAt: null })
  const removal = unsubscribeRequest("typeform", { ...receipt, inputs })
  assert.equal(removal.method, "DELETE")
  assert.equal(removal.url, request.url)
  for (const fields of [{ enabled: false }, { verify_ssl: false }, { tag: null }]) {
    await assert.rejects(
      readSubscription("typeform", Response.json({ ...response, ...fields })),
      /subscription response/u,
    )
  }
})
