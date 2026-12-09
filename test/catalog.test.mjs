import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { catalog, catalogByKind } from "@checkfu/integrations/catalog"
import { actionDocument, apiSetup } from "@checkfu/integrations/api"
import { channels } from "@checkfu/integrations/channels"
import { connectors } from "@checkfu/integrations/connectors"
import { providers } from "@checkfu/integrations/providers"
import { webhooks } from "@checkfu/integrations/webhooks"
import { parse } from "yaml"
import { webhookEvidence } from "../scripts/webhook-evidence.mjs"
import { vendorGaps } from "./vendor-gaps.mjs"

const idsIn = folder => readdirSync(new URL(`../catalog/${folder}/`, import.meta.url))
  .filter(file => file.endsWith(".yaml"))
  .map(file => file.slice(0, -5))
  .sort()

const serviceDefinition = id => parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8"))

test("the catalog advertises tools from linked documents and shared YAML action rules", () => {
  const serviceIds = new Set(idsIn("services"))
  /** @type {(...args: Parameters<typeof actionDocument>) => boolean} */
  const hasProjection = (source, settings) => {
    try {
      return actionDocument(source, settings) !== null
    } catch {
      return false
    }
  }
  let projected = 0
  let linked = 0
  for (const entry of catalog) {
    const setup = apiSetup(entry.id)
    const settings = Object.fromEntries((setup?.settings ?? []).flatMap(({ id, default: value }) =>
      value === undefined ? [] : [[id, value]]))
    const availableAction = hasProjection(entry.id, settings)
    if (serviceIds.has(entry.id)) {
      const definition = serviceDefinition(entry.id)
      assert.equal(hasProjection(definition, settings), availableAction, entry.id)
    }
    const linkedDocument = setup != null && setup.documentUrl !== null
    if (linkedDocument) linked++
    if (availableAction) projected++
    assert.equal(entry.apiTools === true, linkedDocument || availableAction, entry.id)
  }
  assert.ok(linked > 0)
  assert.ok(projected > 0)
})

test("configured catalog actions carry public settings backed by existing YAML examples", () => {
  const example = catalog.find(({ id }) => id === "typesense")
  assert.deepEqual(example?.configuredApiActions, [{ name: "get_collection", settings: ["host", "collection"] }])

  for (const entry of catalog) {
    for (const { name, settings } of entry.configuredApiActions ?? []) {
      const source = serviceDefinition(entry.id)
      const api = source.reference.surfaces.api
      const action = api.actions.find(candidate => candidate.name === name)
      assert.ok(action, `${entry.id}.${name}`)
      const setup = apiSetup(entry.id)
      assert.ok(setup, entry.id)
      assert.ok(settings.length > 0)
      assert.equal(new Set(settings).size, settings.length)
      for (const id of settings) {
        assert.ok(setup.settings.some(field => field.id === id && field.secret !== true), `${entry.id}.${id}`)
      }
      const examples = [...(action.examples ?? []), ...(api.check?.examples ?? []).filter(item => item.action === name)]
      assert.ok(examples.some(({ settings: values }) => {
        if (values === undefined) return false
        return actionDocument(entry.id, values, { action: name }) !== null
      }), `${entry.id}.${name}`)
    }
  }
})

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

test("multiple surfaces of one kind add only one directory entry", () => {
  let hasMultipleSurfaces = false
  for (const entry of catalog) {
    const kinds = new Set(entry.capabilities.map(({ kind }) => kind))
    assert.equal(new Set(entry.capabilities.map(({ kind, surface }) => `${kind}:${surface}`)).size,
      entry.capabilities.length, entry.id)
    for (const kind of kinds) {
      assert.equal(catalogByKind[kind].filter(candidate => candidate === entry).length, 1, entry.id)
    }
    hasMultipleSurfaces ||= kinds.size < entry.capabilities.length
  }
  assert.ok(hasMultipleSurfaces)
  assert.deepEqual(catalog.find(entry => entry.id === "webhook")?.capabilities, [
    { kind: "trigger", surface: "webhook", supported: true },
  ])
})

test("discoverable entries do not implicitly become runtime adapters", () => {
  assert.deepEqual(Object.keys(providers).sort(), catalogByKind.provider.map(({ id }) => id).sort())
  assert.ok(catalogByKind.connector.some(entry => entry.id === "linear" && connectors.linear !== undefined))
  const declaredWebhooks = idsIn("services").filter(id => serviceDefinition(id).surfaces?.webhook !== undefined)
  assert.deepEqual(Object.keys(webhooks).sort(), declaredWebhooks)
  const declaredChannels = idsIn("services").filter(id => serviceDefinition(id).surfaces?.channel !== undefined)
  assert.deepEqual(Object.keys(channels), declaredChannels)
  const formChannels = idsIn("services").filter(id =>
    serviceDefinition(id).reference.surfaces.channel?.form_message_lookup?.transport?.setup !== undefined)
  assert.deepEqual(catalogByKind.channel.filter(entry => entry.capabilities.some(capability =>
    capability.kind === "channel" && capability.formMessageSetup === true)).map(entry => entry.id).sort(), formChannels)
  assert.deepEqual(catalogByKind.channel.filter(entry => entry.capabilities.some(capability =>
    capability.kind === "channel" && capability.supported)).map(entry => entry.id).sort(),
    [...new Set([...declaredChannels, ...formChannels])].sort())
  assert.ok(catalogByKind.provider.some(entry => entry.id === "google-gemini"))
  assert.ok(catalogByKind.channel.some(entry => entry.id === "slack"))
})

test("every native webhook identifies its vendor verification evidence", () => {
  const supported = catalog
    .filter(entry => entry.id !== "webhook" && entry.capabilities.some(capability =>
      capability.surface === "webhook" && capability.supported))
    .map(entry => entry.id)
  const verified = Object.keys(webhooks).filter(id => {
    const definition = serviceDefinition(id)
    const evidence = webhookEvidence(id, definition)
    if (evidence === "sdk" || evidence === "example") return true
    assert.ok(vendorGaps[id]?.documentation, id)
    return false
  })
  assert.deepEqual(supported, verified)
})
