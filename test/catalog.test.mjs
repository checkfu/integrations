import assert from "node:assert/strict"
import { readdirSync } from "node:fs"
import { test } from "node:test"
import { catalog, catalogByKind } from "@checkfu/integrations/catalog"
import { channels } from "@checkfu/integrations/channels"
import { connectors } from "@checkfu/integrations/connectors"
import { providers } from "@checkfu/integrations/providers"
import { triggers } from "@checkfu/integrations/triggers"
import { webhooks } from "@checkfu/integrations/webhooks"

const idsIn = folder => readdirSync(new URL(`../catalog/${folder}/`, import.meta.url))
  .filter(file => file.endsWith(".yaml"))
  .map(file => file.slice(0, -5))
  .sort()

test("the directory covers every YAML entry and indexes each capability", () => {
  const triggerIds = idsIn("triggers")
  assert.deepEqual(catalog.map(entry => entry.id).sort(), [
    ...idsIn("providers"), ...idsIn("services"), ...triggerIds,
  ].sort())
  assert.equal(new Set(catalog.map(entry => entry.id)).size, catalog.length)

  for (const kind of ["provider", "connector", "trigger", "channel"]) {
    const indexed = catalogByKind[kind]
    assert.ok(indexed.length > 0)
    assert.deepEqual(indexed, catalog.filter(entry => entry.capabilities.some(capability => capability.kind === kind)))
  }

  const revision = "[a-f0-9]{40}"
  for (const entry of catalog.filter(entry => !triggerIds.includes(entry.id))) {
    const folder = entry.capabilities.some(({ kind }) => kind === "provider") ? "providers" : "checked"
    assert.match(entry.source, new RegExp(`/blob/${revision}/catalog/${folder}/${entry.id}\\.yaml$`))
  }
})

test("a service belongs to each matching index with one entry per capability", () => {
  const github = catalog.find(entry => entry.id === "github")
  assert.deepEqual(github?.capabilities, [
    { kind: "connector", surface: "api" },
    { kind: "connector", surface: "mcp" },
    { kind: "connector", surface: "cli" },
    { kind: "trigger", surface: "webhook" },
  ])
  assert.equal(catalogByKind.connector.filter(entry => entry === github).length, 1)
  assert.equal(catalogByKind.trigger.filter(entry => entry === github).length, 1)
  assert.deepEqual(catalog.find(entry => entry.id === "schedule")?.capabilities, [
    { kind: "trigger", surface: "schedule" },
  ])
})

test("discoverable entries do not implicitly become runtime adapters", () => {
  assert.deepEqual(Object.keys(providers), ["anthropic", "openai", "openrouter"])
  assert.deepEqual(Object.keys(connectors), ["github", "linear", "notion"])
  assert.deepEqual(Object.keys(webhooks), ["clerk", "github", "linear", "notion", "paddle", "polar", "resend", "stripe"])
  assert.deepEqual(Object.keys(triggers), ["webhook"])
  assert.deepEqual(Object.keys(channels), ["discord"])
  assert.ok(catalogByKind.provider.some(entry => entry.id === "google-gemini"))
  assert.ok(catalogByKind.channel.some(entry => entry.id === "slack"))
})
