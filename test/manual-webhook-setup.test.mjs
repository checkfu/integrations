import assert from "node:assert/strict"
import { test } from "node:test"
import { catalogByKind } from "@checkfu/integrations/catalog"
import goToWebinar from "@checkfu/integrations/services/goto-webinar"
import typeform from "@checkfu/integrations/services/typeform"
import airtable from "@checkfu/integrations/services/airtable"
import { manualWebhookSetup, webhookSetup } from "@checkfu/integrations/webhook-setup"

test("manual webhook setup offers events with authenticated routing fields", () => {
  const setup = manualWebhookSetup("typeform")
  assert.deepEqual(setup, {
    name: "Typeform",
    requiresAccount: true,
    events: ["form_response"],
  })
  assert.deepEqual(manualWebhookSetup(typeform), setup)
  assert.ok(manualWebhookSetup("agentmail").events.includes("message.received"))
  for (const source of ["github", "notion", "telegram", "onfleet", "__proto__"]) {
    assert.equal(manualWebhookSetup(source), null, source)
  }
})

test("a custom setup excludes unsigned events and verifiers that need extra host policy", () => {
  for (const verify of [
    { signed_content: "{body}", event_type: "{header.x-untrusted}" },
    { signed_content: "{url}{body}", event_type: "{body.event_type}" },
  ]) {
    const source = /** @type {any} */ (structuredClone(typeform))
    const events = source.reference.surfaces.events
    events.event_type = verify.event_type
    events.verify.signed_content = verify.signed_content
    assert.equal(manualWebhookSetup(source), null)
  }
})

test("a timestamp-signed setup requires an explicit receiver policy", () => {
  const setup = {
    name: "GoTo Webinar",
    events: ["registrant.joined"],
    requiresAccount: true,
    requiresTimestampTolerance: true,
    requires: goToWebinar.reference.surfaces.events.requires,
  }
  for (const source of ["goto-webinar", goToWebinar]) {
    for (const timestampToleranceSeconds of [undefined, -1, 0.5, Infinity]) {
      assert.equal(manualWebhookSetup(source, { timestampToleranceSeconds }), null)
    }
    assert.deepEqual(manualWebhookSetup(source, { timestampToleranceSeconds: 300 }), setup)
  }
})

test("an alternate proof cannot bypass required receiver freshness", () => {
  const verify = goToWebinar.reference.surfaces.events.verify
  for (const fallback of [
    { type: "hmac_sha256", encoding: "hex", header: "x-old-signature",
      header_format: "{signature}", signed_content: "{body}" },
    { ...verify, header: "x-old-signature", timestamp: { ...verify.timestamp, tolerance_seconds: 300 } },
    { type: "standard_webhooks" },
  ]) {
    const source = /** @type {any} */ (structuredClone(goToWebinar))
    source.reference.surfaces.events.more_verify = [fallback]
    assert.equal(manualWebhookSetup(source, { timestampToleranceSeconds: 60 }), null)
  }
})

test("the catalog advertises a manual setup only when the public projection offers it", () => {
  const advertised = catalogByKind.trigger.filter(({ capabilities }) =>
    capabilities.some(capability => capability.surface === "webhook" && capability.manualSetup))
  assert.ok(advertised.some(({ id }) => id === "typeform"))
  for (const { id, capabilities } of catalogByKind.trigger) {
    const trigger = capabilities.find(capability => capability.surface === "webhook")
    assert.equal(trigger?.manualSetup === true, manualWebhookSetup(id) !== null, id)
    const timed = manualWebhookSetup(id, { timestampToleranceSeconds: 300 })
    assert.equal(trigger?.manualSetupWithHostTimestamp === true, timed?.requiresTimestampTolerance === true, id)
    const provisioning = webhookSetup(id, { timestampToleranceSeconds: 300, acknowledgeProvisioning: true })
    assert.equal(trigger?.manualSetupWithProvisioning === true, provisioning?.requiresProvisioningAcknowledgement === true, id)
  }
})


test("the setup projection offers a signed change feed through its managed registration", () => {
  const fromCatalog = webhookSetup("airtable")
  assert.deepEqual(fromCatalog, {
    name: "Airtable", events: ["changes"], requiresAccount: false, managedOnly: true,
    requires: airtable.reference.surfaces.events.requires,
  })
  assert.deepEqual(webhookSetup(airtable), fromCatalog)
  assert.equal(manualWebhookSetup("airtable"), null)
  assert.deepEqual(webhookSetup("typeform"), manualWebhookSetup("typeform"))
  assert.equal(webhookSetup("__proto__"), null)
  for (const { id, capabilities } of catalogByKind.trigger) {
    const trigger = capabilities.find(capability => capability.surface === "webhook")
    assert.equal(trigger?.managedSetup === true, webhookSetup(id)?.managedOnly === true, id)
  }
})
