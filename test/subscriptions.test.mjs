import assert from "node:assert/strict"
import { test } from "node:test"
import * as subscriptions from "@checkfu/integrations/subscriptions"
import airtable from "@checkfu/integrations/services/airtable"
import resend from "@checkfu/integrations/services/resend"
import github from "@checkfu/integrations/services/github"

const { subscribeRequest, readSubscription, renewRequest, unsubscribeRequest } = subscriptions
const endpoint = "https://checks.example.com/received"
const nowMs = Date.parse("2026-12-07T12:00:00Z")
const inputs = { owner: "test-account", repo: "sample" }

test("GitHub registration and removal use the same source, path and input values", async () => {
  const prepared = subscribeRequest(github, {url:endpoint, inputs, events:["issue_comment"], secret:"sample-signing-secret", nowMs})
  assert.equal(prepared.credential, "token")
  assert.equal(prepared.secret, "supplied")
  assert.equal(prepared.request.method, "POST")
  assert.equal(prepared.request.url, "https://api.github.com/repos/test-account/sample/hooks")
  assert.equal(prepared.request.headers.has("authorization"), false)
  assert.equal(prepared.request.redirect, "manual")
  assert.deepEqual(await prepared.request.json(), {
    name:"web", active:true, events:["issue_comment"], config:{url:endpoint, content_type:"json", secret:"sample-signing-secret"},
  })
  const receipt = await readSubscription("github", Response.json({id:485}, {status:201}), {nowMs})
  assert.deepEqual(receipt, {id:"485",secret:null,expiresAt:null})
  const remove = unsubscribeRequest(github, {...receipt, inputs})
  assert.equal(remove.method, "DELETE")
  assert.equal(remove.url, "https://api.github.com/repos/test-account/sample/hooks/485")
  assert.equal(renewRequest(github, {...receipt, inputs}), null)
})

test("Resend returns its secret and fails before issuing an unknown event request", async () => {
  const prepared = subscribeRequest("resend", {url:endpoint, events:["email.received"], nowMs})
  assert.equal(prepared.secret, "returned")
  assert.deepEqual(await prepared.request.json(), {endpoint, events:["email.received"]})
  assert.deepEqual(await readSubscription("resend", Response.json({id:"fixture-hook", signing_secret:"whsec_example"}), {nowMs}), {
    id:"fixture-hook", secret:"whsec_example", expiresAt:null,
  })
  assert.throws(() => subscribeRequest("resend", {url:endpoint, events:["invalid"], nowMs}), /event/u)
})

test("Airtable registration observes the response expiration and builds the refresh path", async () => {
  const inputs = {baseId:"appTestBase"}
  const prepared = subscribeRequest("airtable", {url:endpoint, inputs, events:[], nowMs})
  assert.equal(prepared.request.url, "https://api.airtable.com/v0/bases/appTestBase/webhooks")
  assert.deepEqual(await prepared.request.json(), {notificationUrl:endpoint,specification:{options:{filters:{dataTypes:["tableData"]}}}})
  const receipt = await readSubscription("airtable", Response.json({
    id:"achExample", macSecretBase64:"sample-signed-endpoint-secret", expirationTime:"2026-12-14T10:00:00Z",
  }), {nowMs})
  assert.deepEqual(receipt, {
    id:"achExample", secret:"sample-signed-endpoint-secret", expiresAt:"2026-12-14T10:00:00.000Z",
  })
  const refresh = renewRequest("airtable", {...receipt, inputs})
  assert.equal(refresh.method,"POST")
  assert.equal(refresh.url,"https://api.airtable.com/v0/bases/appTestBase/webhooks/achExample/refresh")
})

test("URL template arguments cannot change the destination or resource path", async () => {
  for (const owner of ["..", "x/../../", "x%2fy", "other\\path", "user?key=value", "x#new", "", " x "]) {
    assert.throws(() => subscribeRequest("github", {url:endpoint, inputs:{...inputs,owner},events:["pull_request"],secret:"sample", nowMs}), /input/u)
  }
  assert.throws(() => subscribeRequest("github", {url:"http://127.0.0.1/test", inputs, events:["pull_request"], secret:"sample", nowMs}), /HTTPS/u)
  assert.throws(() => unsubscribeRequest("github", {id:"../other", inputs}), /input/u)
  await assert.rejects(readSubscription("resend", Response.json({error:"sensitive"}, {status:401}), {nowMs}), /subscription response/u)
})


test("catalog registration fixtures parse with no API credential or transport", async () => {
  for (const definition of [airtable, github, resend]) {
    const { response_example } = definition.reference.surfaces.events.subscribe
    const receipt = await readSubscription(definition.id, Response.json(response_example.body), { nowMs })
    assert.ok(receipt.id)
  }
})

test("Airtable can report an indefinite subscription and a renewal can return only its new expiration", async () => {
  const receipt = await readSubscription("airtable", Response.json({
    id: "fixture-hook", macSecretBase64: "fixture", expirationTime: null,
  }), { nowMs })
  assert.equal(receipt.expiresAt, null)
  assert.deepEqual(await readSubscription("airtable", Response.json({
    expirationTime:"2026-12-14T10:00:00Z",
  }), { phase: "renew", nowMs }), { id: null, secret: null, expiresAt: "2026-12-14T10:00:00.000Z" })
})

// The Bot API uses one webhook per bot and returns true in the result envelope.
// https://core.telegram.org/bots/api#setwebhook
// https://core.telegram.org/bots/api#deletewebhook
test("Telegram prepares the bot's webhook lifecycle and checks the result envelope", async () => {
  const telegram = (await import("@checkfu/integrations/services/telegram")).default
  const options = { url: endpoint, events: ["message", "callback_query", "message"], secret: "receiver_fixture-secret" }
  for (const source of ["telegram", telegram]) {
    const prepared = subscribeRequest(source, options)
    assert.equal(prepared.request.url, "https://api.telegram.org/setWebhook")
    assert.equal(prepared.request.method, "POST")
    assert.equal(prepared.request.redirect, "manual")
    assert.equal(prepared.request.headers.has("authorization"), false)
    assert.equal(prepared.credential, "bot_token")
    assert.equal(prepared.secret, "supplied")
    assert.deepEqual(await prepared.request.json(), {
      url: endpoint, allowed_updates: ["message", "callback_query"], secret_token: options.secret,
    })
    assert.throws(() => subscribeRequest(source, { ...options, events: ["unknown_event"] }), /event/u)
    for (const secret of [undefined, "a,b", "é", "x".repeat(257)]) {
      assert.throws(() => subscribeRequest(source, { ...options, secret }), /secret/u)
    }
    for (const body of [{ ok: false, result: true }, { ok: true, result: false }, { ok: true }, {}]) {
      await assert.rejects(readSubscription(source, Response.json(body)), /response/u)
    }
    const receipt = await readSubscription(source, Response.json({ ok: true, result: true }))
    assert.deepEqual(receipt, { id: null, secret: null, expiresAt: null })
    assert.equal(renewRequest(source, receipt), null)
    const remove = unsubscribeRequest(source, receipt)
    assert.equal(remove.url, "https://api.telegram.org/deleteWebhook")
    assert.equal(remove.method, "POST")
    assert.equal(remove.body, null)
  }
})

// Mautic can create a disabled webhook when the user lacks publish permission.
// https://devdocs.mautic.org/en/7.3/rest_api/webhooks.html#create-webhook
test("Mautic registration confirms publication before accepting the receipt", async () => {
  const settings = { host: "mautic.example.com" }
  const prepared = subscribeRequest("mautic", {
    url: endpoint, inputs: { name: "Contact updates" }, events: ["mautic.lead_post_save_new"],
    secret: "example-signing-secret", settings,
  })
  assert.equal(prepared.request.url, "https://mautic.example.com/api/hooks/new")
  assert.equal((await prepared.request.json()).isPublished, true)
  for (const hook of [{ id: 2, isPublished: false }, { id: 2 }]) {
    await assert.rejects(readSubscription("mautic", Response.json({ hook }, { status: 201 })), /subscription response/u)
  }
  const receipt = await readSubscription("mautic", Response.json({ hook: { id: 2, isPublished: true } }, { status: 201 }))
  assert.deepEqual(receipt, { id: "2", secret: null, expiresAt: null })
  assert.equal(unsubscribeRequest("mautic", { ...receipt, settings, inputs: { name: "Contact updates" } }).url,
    "https://mautic.example.com/api/hooks/2/delete")
})

// https://developer.squareup.com/reference/square/webhook-subscriptions-api/create-webhook-subscription
test("Square prepares creation and deletion and parses the returned signing key", async () => {
  const inputs = { name: "Invoices" }
  const events = ["invoice.published", "invoice.published"]
  const prepared = subscribeRequest("square", { url: endpoint, inputs, events })
  assert.equal(prepared.request.url, "https://connect.squareup.com/v2/webhooks/subscriptions")
  assert.equal(prepared.request.method, "POST")
  assert.equal(prepared.request.redirect, "manual")
  assert.equal(prepared.request.headers.has("authorization"), false)
  assert.equal(prepared.credential, "access_token")
  assert.equal(prepared.secret, "returned")
  assert.deepEqual(await prepared.request.json(), {
    subscription: {
      name: "Invoices", notification_url: endpoint, event_types: ["invoice.published"],
      api_version: "2026-11-18", enabled: true,
    },
  })
  assert.throws(() => subscribeRequest("square", { url: endpoint, inputs: { name: "" }, events }), /name/u)
  assert.throws(() => subscribeRequest("square", { url: endpoint, inputs, events: ["unknown"] }), /event/u)
  const subscription = { id: "fixture-subscription", signature_key: "fixture-signing-key", enabled: true }
  const receipt = await readSubscription("square", Response.json({ subscription }))
  assert.deepEqual(receipt, { id: "fixture-subscription", secret: "fixture-signing-key", expiresAt: null })
  for (const invalid of [
    { ...subscription, enabled: false },
    { ...subscription, id: null },
    { ...subscription, signature_key: null },
  ]) {
    await assert.rejects(readSubscription("square", Response.json({ subscription: invalid })), /response|secret|id/u)
  }
  const remove = unsubscribeRequest("square", { ...receipt, inputs })
  assert.equal(remove.method, "DELETE")
  assert.equal(remove.url, "https://connect.squareup.com/v2/webhooks/subscriptions/fixture-subscription")
  assert.equal(remove.redirect, "manual")
  assert.equal(renewRequest("square", receipt), null)
})

test("registration setup exposes the credential, inputs, events and lifecycle without a receipt", () => {
  const { subscriptionSetup } = subscriptions
  const gitHub = subscriptionSetup("github")
  assert.deepEqual(gitHub, subscriptionSetup(github))
  assert.equal(gitHub.credential, "token")
  assert.deepEqual(gitHub.send, { header: "Authorization", value: "Bearer {token}" })
  assert.deepEqual(gitHub.inputs.map(({ id }) => id), ["owner", "repo"])
  assert.ok(gitHub.events.includes("issues"))
  assert.equal(gitHub.secret, "supplied")
  assert.equal(gitHub.expires, false)
  assert.equal(gitHub.canRenew, false)
  assert.equal(gitHub.canRemove, true)
  assert.equal("request" in gitHub, false)

  const base = subscriptionSetup("airtable")
  assert.equal(base.secret, "returned")
  assert.equal(base.expires, true)
  assert.equal(base.canRenew, true)
  assert.deepEqual(base.events, [])
  assert.ok(base.canRemove)

  assert.equal(subscriptionSetup("square").secret, "returned")
  assert.deepEqual(subscriptionSetup("square").send, { header: "Authorization", value: "Bearer {token}" })
  assert.equal(subscriptionSetup({
    ...github,
    reference: {
      ...github.reference,
      surfaces: {
        ...github.reference.surfaces,
        api: { ...github.reference.surfaces.api, accepts: [{ credential: "token" }] },
      },
    },
  }).send, null)
  assert.equal(subscriptionSetup("stripe"), null)
  assert.equal(subscriptionSetup("unknown"), null)
  assert.equal(subscriptionSetup({
    ...github,
    reference: {
      ...github.reference,
      surfaces: {
        ...github.reference.surfaces,
        events: { ...github.reference.surfaces.events, subscribe: undefined },
      },
    },
  }), null)
})

test("registration maps a routed event to its nearest documented subscription event", () => {
  assert.equal(subscriptions.subscriptionEvent("github", "issues.opened"), "issues")
  assert.equal(subscriptions.subscriptionEvent("resend", "email.delivered"), "email.delivered")
  assert.equal(subscriptions.subscriptionEvent("github", "email.delivered"), null)
  assert.equal(subscriptions.subscriptionEvent("airtable", "records.changed"), null)
  assert.equal(subscriptions.subscriptionEvent("unknown", "issues.opened"), null)
})
