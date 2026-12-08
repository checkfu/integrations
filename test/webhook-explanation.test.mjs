import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import telegram from "@checkfu/integrations/services/telegram"
import { explain } from "@checkfu/integrations/webhooks"

test("the explanation shows the verification stage without returning request or secret values", async () => {
  const signingKey = "fixture-key-kept-private"
  const attemptedKey = "wrong-key-kept-private"
  const payload = '{"event_type":"test","private":"body-never-in-diagnostics"}'
  const body = Buffer.from(payload)
  const signature = "sha256=" + createHmac("sha256", signingKey).update(body).digest("base64")
  const headers = new Headers({ "Typeform-Signature": signature, Authorization: "unrelated-header-private" })
  const description = await explain("typeform", { body, headers }, attemptedKey)
  assert.deepEqual(description, [
    { kind: "scheme", schemes: ["hmac_sha256"] },
    { kind: "inputs", bodyBytes: body.byteLength, headers: [{ name: "typeform-signature", present: true }] },
    { kind: "result", ok: false, reason: "signature" },
  ])
  assert.deepEqual((await explain("typeform", { body, headers }, signingKey)).at(-1), {
    kind: "result",
    ok: true,
    proof: "signature",
  })
  const json = JSON.stringify(description)
  for (const value of [
    signingKey,
    attemptedKey,
    payload,
    "body-never-in-diagnostics",
    signature,
    "unrelated-header-private",
  ]) {
    assert.equal(json.includes(value), false)
  }
  assert.deepEqual(await explain("unknown", { body, headers }, signingKey), [
    { kind: "result", ok: false, reason: "unknown_source" },
  ])
})

test("custom shared-token explanations report proof and omit key material from configured header names", async () => {
  const secret = "fixture-private-key"
  const name = "x-unsafe-" + secret
  const input = {
    headers: new Headers({ [name]: secret }),
    body: Buffer.from('{"update_id":4}'),
  }
  const definition = structuredClone(telegram)
  definition.id = "private-token"
  definition.reference.surfaces.events.verify.header = name.toUpperCase()
  assert.deepEqual(await explain(definition, input, ["prior-key", secret]), [
    { kind: "scheme", schemes: ["shared_token"] },
    { kind: "inputs", bodyBytes: input.body.byteLength, headers: [] },
    { kind: "result", ok: true, proof: "shared_token" },
  ])
})
