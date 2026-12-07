import assert from "node:assert/strict"
import { readdirSync } from "node:fs"
import { test } from "node:test"
import { catalog, catalogByKind } from "@checkfu/integrations/catalog"
import { channels } from "@checkfu/integrations/channels"
import { connectors } from "@checkfu/integrations/connectors"
import { providers } from "@checkfu/integrations/providers"
import { webhooks } from "@checkfu/integrations/webhooks"
import { nativeWebhookEvidence } from "../scripts/webhook-evidence.mjs"
import { vendorGaps } from "./vendor-gaps.mjs"

const idsIn = folder => readdirSync(new URL(`../catalog/${folder}/`, import.meta.url))
  .filter(file => file.endsWith(".yaml"))
  .map(file => file.slice(0, -5))
  .sort()

test("the directory covers every YAML entry and indexes each capability", () => {
  assert.deepEqual(catalog.map(entry => entry.id).sort(), [
    ...idsIn("providers"), ...idsIn("services"), "webhook",
  ].sort())
  assert.equal(new Set(catalog.map(entry => entry.id)).size, catalog.length)

  for (const kind of ["provider", "connector", "trigger", "channel"]) {
    const indexed = catalogByKind[kind]
    assert.ok(indexed.length > 0)
    assert.deepEqual(indexed, catalog.filter(entry => entry.capabilities.some(capability => capability.kind === kind)))
  }

  for (const entry of catalog) {
    assert.equal(Object.hasOwn(entry, "source"), false, entry.id)
  }
})

test("a service belongs to each matching index with one entry per capability", () => {
  const github = catalog.find(entry => entry.id === "github")
  assert.deepEqual(github?.capabilities, [
    { kind: "connector", surface: "api", supported: false },
    { kind: "connector", surface: "mcp", supported: true },
    { kind: "connector", surface: "cli", supported: false },
    { kind: "trigger", surface: "webhook", supported: true },
  ])
  assert.equal(catalogByKind.connector.filter(entry => entry === github).length, 1)
  assert.equal(catalogByKind.trigger.filter(entry => entry === github).length, 1)
  assert.deepEqual(catalog.find(entry => entry.id === "webhook")?.capabilities, [
    { kind: "trigger", surface: "webhook", supported: true },
  ])
})

test("discoverable entries do not implicitly become runtime adapters", () => {
  assert.deepEqual(Object.keys(providers).sort(), catalogByKind.provider.map(({ id }) => id).sort())
  assert.ok(catalogByKind.connector.some(entry => entry.id === "linear" && connectors.linear !== undefined))
  assert.deepEqual(Object.keys(webhooks), ["clerk", "github", "linear", "notion", "paddle", "polar", "resend", "stripe"])
  assert.deepEqual(Object.keys(channels), ["discord"])
  assert.ok(catalogByKind.provider.some(entry => entry.id === "google-gemini"))
  assert.ok(catalogByKind.channel.some(entry => entry.id === "slack"))
})

test("every native webhook identifies its vendor verification evidence", () => {
  const supported = catalog
    .filter(entry => entry.id !== "webhook" && entry.capabilities.some(capability =>
      capability.surface === "webhook" && capability.supported))
    .map(entry => entry.id)
  for (const id of Object.keys(webhooks)) {
    if (supported.includes(id)) assert.equal(nativeWebhookEvidence[id], "sdk", id)
    else assert.ok(vendorGaps[id]?.documentation, id)
  }
  assert.deepEqual(supported, Object.keys(nativeWebhookEvidence).filter(id => nativeWebhookEvidence[id] === "sdk"))
})
