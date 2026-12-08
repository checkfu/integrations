import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { readdirSync, readFileSync } from "node:fs"
import { parse } from "yaml"
import { test } from "node:test"
import { forms, fromForm, validateDefinition } from "@checkfu/integrations/validate"
import { signStandardWebhook, verifyWebhook } from "@checkfu/integrations/webhooks"

const base = { id: "private-webhook", name: "Private webhook", domain: "private.example" }
const payload = JSON.stringify({ data: { event: "created", id: "object-1" } })
const body = Buffer.from(payload)
const event = { event_path: "data.event", id_path: "data.id" }

test("a generated HMAC form verifies original bytes using the separate host-held credential", async () => {
  const secret = "supplied-at-delivery-only"
  const input = {
    ...base,
    ...event,
    algorithm: "hmac_sha256",
    encoding: "base64",
    signature_header: "X-Signature",
    signature_prefix: "sha256=",
    secret,
  }
  assert.equal(forms.webhook.hmac_header.credential.secret, true)
  assert.ok(forms.webhook.hmac_header.fields.some(field => field.id === "signature_header" && field.required))
  const definition = fromForm("hmac_header", input)
  assert.deepEqual(validateDefinition(definition, { issues: true }), { ok: true, definition })
  assert.equal(JSON.stringify(definition).includes(secret), false)
  const signature = "sha256=" + createHmac("sha256", secret).update(body).digest("base64")
  const headers = new Headers({ "X-Signature": signature })
  assert.deepEqual(await verifyWebhook(definition, { body, headers }, secret), {
    ok: true,
    proof: "signature",
    event: "created",
    id: "object-1",
    account: null,
    claimed: { event: null, id: null },
    payload: JSON.parse(payload),
  })
  assert.deepEqual(await verifyWebhook(definition, { headers, body: Buffer.from(payload + "\n") }, secret), {
    ok: false,
    reason: "signature",
  })
})

test("a guided SHA-512 definition round-trips hex keys independently of base64 signatures", async () => {
  const verifier = {
    type: "hmac_sha512",
    encoding: "base64",
    header: "X-Signature",
    header_format: "{signature}",
    signed_content: "{body}",
    secret: { decode: "hex" },
  }
  const [kind, input] = formFor(verifier)
  assert.equal(input.key_encoding, "hex")
  const definition = fromForm(kind, { ...base, ...event, ...input })
  assert.deepEqual(definition.reference.surfaces.events.verify, verifier)

  const key = "000102037f80feff"
  const digest = createHmac("sha512", Buffer.from(key, "hex")).update(body).digest()
  const headers = new Headers({ "X-Signature": digest.toString("base64") })
  assert.deepEqual(await verifyWebhook(definition, { body, headers }, key), {
    ok: true,
    proof: "signature",
    event: "created",
    id: "object-1",
    account: null,
    claimed: { event: null, id: null },
    payload: JSON.parse(payload),
  })
  const hexSignature = new Headers({ "X-Signature": digest.toString("hex") })
  assert.deepEqual(await verifyWebhook(definition, { body, headers: hexSignature }, key), {
    ok: false,
    reason: "signature",
  })
  assert.deepEqual(await verifyWebhook(definition, { body, headers }, key + "0"), { ok: false, reason: "secret" })
})

test("an omitted or explicit text key encoding keeps SHA-1 and SHA-256 signing keys literal", async () => {
  const key = "000102037f80feff"
  for (const [type, algorithm] of [
    ["hmac_sha1", "sha1"],
    ["hmac_sha256", "sha256"],
  ]) {
    const input = { ...base, algorithm: type, encoding: "hex", signature_header: "X-Signature" }
    const defaultDefinition = fromForm("hmac_header", input)
    const textDefinition = fromForm("hmac_header", { ...input, key_encoding: "text" })
    assert.deepEqual(textDefinition, defaultDefinition)
    assert.equal(textDefinition.reference.surfaces.events.verify.secret, undefined)
    const signature = createHmac(algorithm, key).update(body).digest("hex")
    const headers = new Headers({ "X-Signature": signature })
    assert.equal((await verifyWebhook(textDefinition, { body, headers }, key)).ok, true)
    assert.throws(() => fromForm("hmac_header", { ...input, key_encoding: "decimal" }), /key_encoding/u)
  }
})

test("forms keep a token event claimed and a Standard Webhooks fallback ID signed", async () => {
  const token = fromForm("shared_token", { ...base, ...event, token_header: "X-Webhook-Token" })
  assert.deepEqual(
    await verifyWebhook(token, { body, headers: new Headers({ "X-Webhook-Token": "test-key" }) }, "test-key"),
    {
      ok: true,
      proof: "shared_token",
      event: null,
      id: null,
      account: null,
      claimed: { event: "created", id: "object-1" },
      payload: JSON.parse(payload),
    },
  )

  const timestampSeconds = 1765152000
  const id = "evt-private"
  const secret = "whsec_" + Buffer.alloc(32, 71).toString("base64")
  const signature = await signStandardWebhook({ id, timestampSeconds, payload: body, secrets: secret })
  const headers = new Headers({
    "webhook-id": id,
    "webhook-timestamp": String(timestampSeconds),
    "webhook-signature": signature,
  })
  const standard = fromForm("standard_webhooks", { ...base, event_path: "data.event" })
  assert.deepEqual(await verifyWebhook(standard, { body, headers }, secret, { nowMs: timestampSeconds * 1000 }), {
    ok: true,
    proof: "signature",
    event: "created",
    id,
    account: null,
    claimed: { event: null, id: null },
    payload: JSON.parse(payload),
  })
})

test("the form rejects a template in an event path and timestamp settings without a header", () => {
  assert.throws(
    () => fromForm("shared_token", { ...base, token_header: "X-Token", id_path: "{body.data.id}" }),
    /id_path/u,
  )
  assert.throws(
    () =>
      fromForm("hmac_header", {
        ...base,
        signature_header: "X-Signature",
        algorithm: "hmac_sha256",
        encoding: "hex",
        timestamp_tolerance: "60",
      }),
    /timestamp_header/u,
  )
})

test("the separate timestamp is signed and checked against its configured tolerance", async () => {
  const definition = fromForm("hmac_header", {
    ...base,
    ...event,
    signature_header: "X-Signature",
    algorithm: "hmac_sha256",
    encoding: "hex",
    timestamp_header: "X-Sent-At",
    timestamp_prefix: "v0:",
    timestamp_separator: ":",
    timestamp_tolerance: "60",
  })
  const timestamp = 1765152000
  const secret = "timestamp-fixture"
  const signed = createHmac("sha256", secret).update(`v0:${timestamp}:`).update(body).digest("hex")
  const headers = new Headers({ "X-Signature": signed, "X-Sent-At": String(timestamp) })
  assert.equal((await verifyWebhook(definition, { body, headers }, secret, { nowMs: timestamp * 1000 })).ok, true)
  assert.deepEqual(await verifyWebhook(definition, { body, headers }, secret, { nowMs: (timestamp + 61) * 1000 }), {
    ok: false,
    reason: "timestamp",
  })
  headers.set("X-Sent-At", String(timestamp + 1))
  assert.deepEqual(await verifyWebhook(definition, { body, headers }, secret, { nowMs: timestamp * 1000 }), {
    ok: false,
    reason: "signature",
  })
})

const allowedKeys = (value, keys) => Object.keys(value).every(key => keys.includes(key))

function formFor(spec) {
  if (
    spec.type === "standard_webhooks" &&
    typeof spec.tolerance_seconds === "number" &&
    allowedKeys(spec, ["type", "tolerance_seconds"])
  ) {
    return ["standard_webhooks", { timestamp_tolerance: String(spec.tolerance_seconds) }]
  }
  if (spec.type === "token" && spec.header !== undefined && allowedKeys(spec, ["type", "header", "token_max_length"])) {
    return ["shared_token", { token_header: spec.header, token_max_length: spec.token_max_length?.toString() }]
  }
  if (
    !["hmac_sha1", "hmac_sha256", "hmac_sha512"].includes(spec.type) ||
    !allowedKeys(spec, ["type", "encoding", "header", "header_format", "signed_content", "timestamp", "secret"])
  )
    return
  if (spec.secret !== undefined && (spec.secret.decode !== "hex" || !allowedKeys(spec.secret, ["decode"]))) return
  const signature = (spec.header_format ?? "").match(/^([^{}]*)\{signature\}$/u)
  if (signature === null) return
  const input = {
    algorithm: spec.type,
    encoding: spec.encoding,
    signature_header: spec.header,
    signature_prefix: signature[1],
    ...(spec.secret === undefined ? {} : { key_encoding: spec.secret.decode }),
  }
  if (spec.timestamp === undefined && spec.signed_content === "{body}") return ["hmac_header", input]
  if (spec.timestamp?.unit !== "s" || typeof spec.timestamp.tolerance_seconds !== "number") return
  const time = spec.timestamp.value?.match(/^\{header\.([A-Za-z0-9_-]+)\}$/u)
  const signed = spec.signed_content?.match(/^([^{}]*)\{timestamp\}([.:])\{body\}$/u)
  if (!time || !signed) return
  return [
    "hmac_header",
    {
      ...input,
      timestamp_header: time[1],
      timestamp_prefix: signed[1],
      timestamp_separator: signed[2],
      timestamp_tolerance: String(spec.timestamp.tolerance_seconds),
    },
  ]
}

test("every curated verifier expressible by the guided fields round-trips exactly", t => {
  const catalog = new URL("../catalog/services/", import.meta.url)
  const cases = []
  for (const name of readdirSync(catalog).filter(name => name.endsWith(".yaml"))) {
    const definition = parse(readFileSync(new URL(name, catalog), "utf8"))
    const events = definition.reference.surfaces.events
    if (!events) continue
    for (const verifier of [events.verify, ...(events.more_verify ?? [])]) {
      if (!verifier) continue
      const input = formFor(verifier)
      if (!input) continue
      const [kind, values] = input
      const guided = fromForm(kind, {
        id: definition.id,
        name: definition.name,
        domain: definition.reference.domain,
        ...values,
      })
      assert.deepEqual(guided.reference.surfaces.events.verify, verifier, definition.id)
      cases.push([definition.id, kind])
    }
  }
  t.diagnostic(`${cases.length} curator-authored verification rules round-tripped`)
  assert.ok(cases.length >= 8, JSON.stringify(cases))
  assert.deepEqual(
    new Set(cases.map(([, kind]) => kind)),
    new Set(["hmac_header", "shared_token", "standard_webhooks"]),
  )
})
