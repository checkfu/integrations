import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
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

test("an empty provisioning acknowledgement requires exact signed body conditions", async () => {
  const { defineService } = await import("@checkfu/integrations/validate")
  const source = defineService({
    format: 1, id: "private-provisioning", name: "Private provisioning fixture",
    surfaces: { webhook: { setup: "import" } },
    reference: {
      domain: "sender.example", categories: [], sources: {}, credentials: {},
      surfaces: { events: {
        verify: {
          type: "hmac_sha256", encoding: "hex", header: "X-Signature",
          header_format: "sha256={signature}", signed_content: "{body}",
        },
        handshake: {
          when: { method: "POST", values: { "{body.kind}": "probe", "{body.data.phase}": "setup" } },
          verify: true,
          respond: { status: 200 },
        },
      } },
    },
  })
  const key = "fixture-provisioning-secret"
  const probe = { kind: "probe", data: { phase: "setup" } }
  const signedProbe = value => {
    const request = incoming(value)
    const signature = createHmac("sha256", key).update(request.body).digest("hex")
    request.headers.set("X-Signature", "sha256=" + signature)
    return request
  }
  const request = signedProbe(probe)
  assert.deepEqual(await webhookHandshake(source, request, key), {
    respond: { status: 200, headers: {}, body: "" },
  })
  assert.equal(await webhookHandshake(source, request, "wrong-key"), null)
  assert.equal(await webhookHandshake(source, incoming(probe), key), null)
  const tampered = { ...request, body: body({ ...probe, data: { ...probe.data, marker: "changed" } }) }
  assert.equal(await webhookHandshake(source, tampered, key), null)
  assert.equal(await webhookHandshake(source, { ...request, method: "GET" }, key), null)
  const delivery = { kind: "delivery", data: { phase: "setup" } }
  assert.equal(await webhookHandshake(source, signedProbe(delivery), key), null)
  const differentPhase = { kind: "probe", data: { phase: "active" } }
  assert.equal(await webhookHandshake(source, signedProbe(differentPhase), key), null)
  const changed = /** @type {any} */ (structuredClone(source))
  const handshake = changed.reference.surfaces.events.handshake
  for (const invalid of [
    { ...handshake, verify: false },
    { ...handshake, when: { method: "POST" } },
    { ...handshake, when: { ...handshake.when, query: "extra" } },
    { ...handshake, when: { method: "POST", values: { "{body.kind}": "" } } },
    { ...handshake, respond: { status: 200, body: "unbounded response" } },
  ]) {
    changed.reference.surfaces.events.handshake = invalid
    assert.throws(() => defineService(changed), /challenge|signature/u)
  }
  changed.reference.surfaces.events.handshake = handshake
  changed.reference.surfaces.events.body_formats = ["form"]
  assert.throws(() => defineService(changed), /signature over the raw JSON body/u)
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

test("query challenges require a separate token and echo only the declared challenge", async () => {
  const { defineService } = await import("@checkfu/integrations/validate")
  const source = defineService({
    format: 1, id: "private-source", name: "Private fixture",
    surfaces: { webhook: { setup: "import" } },
    reference: {
      domain: "sender.example", categories: [], sources: {}, credentials: {},
      surfaces: { events: {
        verify: {
          type: "hmac_sha256", encoding: "hex", header: "X-Signature",
          header_format: "sha256={signature}", signed_content: "{body}",
        },
        handshake: {
          when: {
            method: "GET", query: "activation.challenge", token_query: "activation.token",
            values: { "{query.activation.mode}": "subscribe" },
          },
          respond: { status: 200, body: "{query.activation.challenge}" },
        },
      } },
    },
  })
  const token = "separate-challenge-fixture"
  const proof = { challengeToken: token }
  const query = new URLSearchParams([
    ["activation.mode", "subscribe"],
    ["activation.challenge", "1158201444"],
    ["activation.token", token],
  ])
  const request = { body: new Uint8Array(), headers: new Headers(), method: "GET", query }
  assert.deepEqual(await webhookHandshake(source, request, "delivery-signing-fixture", proof), {
    respond: { status: 200, headers: { "Content-Type": "text/plain" }, body: "1158201444" },
  })
  assert.equal(await webhookHandshake(source, request, token), null)
  assert.equal(await webhookHandshake(source, request, undefined, { challengeToken: "wrong-token" }), null)
  assert.equal(await webhookHandshake(source, { ...request, method: "POST" }, undefined, proof), null)
  assert.equal(await webhookHandshake(source, { ...request, body: body({}) }, undefined, proof), null)
  for (const [field, value] of [
    ["activation.mode", "other"], ["activation.challenge", ""], ["activation.challenge", "x".repeat(513)],
    ["activation.challenge", "line\nfeed"], ["activation.token", "wrong-token"],
  ]) {
    const changed = new URLSearchParams(query)
    changed.set(field, value)
    assert.equal(await webhookHandshake(source, { ...request, query: changed }, undefined, proof), null)
  }
  for (const name of ["activation.mode", "activation.challenge", "activation.token"]) {
    const repeated = new URLSearchParams(query)
    repeated.append(name, repeated.get(name))
    assert.equal(await webhookHandshake(source, { ...request, query: repeated }, undefined, proof), null)
  }
  const exposingToken = /** @type {any} */ (structuredClone(source))
  exposingToken.reference.surfaces.events.handshake.respond.body = "{query.activation.token}"
  assert.throws(() => defineService(exposingToken), /query challenge/u)
})

test("a HEAD reachability probe only returns an empty acknowledgement", async () => {
  const { defineService } = await import("@checkfu/integrations/validate")
  const { manualWebhookSetup } = await import("@checkfu/integrations/webhook-setup")
  const { verifyWebhook } = await import("@checkfu/integrations/webhooks")
  /** @type {import("@checkfu/integrations/validate").ServiceDefinition} */
  const source = {
    format: 1, id: "private-source", name: "Private fixture",
    surfaces: { webhook: { setup: "import" } },
    reference: {
      domain: "sender.example", categories: [], sources: {}, credentials: {},
      surfaces: { events: {
        verify: {
          type: "hmac_sha256", encoding: "hex", header: "X-Signature",
          header_format: "sha256={signature}", signed_content: "{body}",
        },
        event_type: "{body.type}",
        event_id: "{body.id}",
        types: [{ type: "message.created" }],
        handshake: { when: { method: "HEAD" }, respond: { status: 200 } },
      } },
    },
  }
  const definition = defineService(source)
  const request = { method: "HEAD", body: new Uint8Array(), headers: new Headers() }
  assert.deepEqual(await webhookHandshake(definition, request), {
    respond: { status: 200, headers: {}, body: "" },
  })
  assert.equal(await webhookHandshake(definition, { ...request, method: "GET" }), null)
  assert.equal(await webhookHandshake(definition, { ...request, method: "POST" }), null)
  assert.equal(await webhookHandshake(definition, { ...request, body: body({}) }), null)
  assert.equal((await verifyWebhook(definition, request, "fixture-signing-secret")).ok, false)
  assert.equal(manualWebhookSetup(definition), null)

  for (const amendment of [
    { capture: { value: "{header.secret}" } },
    { verify: true },
    { when: { method: "HEAD", query: "response" } },
    { respond: { status: 200, body: "{header.secret}" } },
    { respond: { status: 200, headers: { "Set-Cookie": "fixture" } } },
    { respond: { status: 302 } },
  ]) {
    const invalid = /** @type {any} */ (structuredClone(source))
    Object.assign(invalid.reference.surfaces.events.handshake, amendment)
    assert.throws(() => defineService(invalid), /HEAD webhook probe/u)
  }
})
