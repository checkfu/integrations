import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { catalog } from "@checkfu/integrations/catalog"
import { availabilityFor, publicMaps } from "./prototype.mjs"

const reference = { type: "reference-only" }
const runtime = (id, kind, surface) => {
  const entry = catalog.find(candidate => candidate.id === id)
  const capability = availabilityFor(entry, publicMaps).capabilities.find(candidate =>
    candidate.kind === kind && candidate.surface === surface)
  assert.ok(capability, `${id} ${kind}/${surface}`)
  return capability.runtime
}

test("matches discovery capabilities against actual definitions and protocol helpers", () => {
  assert.deepEqual(runtime("openai", "provider", "inference"),
    { type: "definition", export: "providers", key: "openai" })
  assert.deepEqual(runtime("google-gemini", "provider", "inference"), reference)
  assert.deepEqual(runtime("linear", "connector", "mcp"),
    { type: "definition", export: "connectors", key: "linear" })
  assert.deepEqual(runtime("linear", "connector", "api"), reference)
  assert.deepEqual(runtime("linear", "trigger", "webhook"), {
    type: "protocol-helper", export: "webhooks", key: "linear", helpers: ["verifyNativeWebhook"],
    events: publicMaps.webhooks.linear.events,
  })
  assert.deepEqual(runtime("github", "connector", "cli"), reference)
  assert.deepEqual(runtime("discord", "trigger", "webhook"), reference)
  assert.deepEqual(runtime("discord", "channel", "channel"), {
    type: "protocol-helper", export: "channels", key: "discord",
    helpers: ["verifyDiscordInteraction", "discordReplyRequest"],
  })
  assert.deepEqual(runtime("webhook", "trigger", "webhook"), {
    type: "protocol-helper", export: "triggers", key: "webhook", helpers: ["verifyWebhookDelivery"],
  })
  assert.deepEqual(runtime("schedule", "trigger", "schedule"), reference)
})

test("extends map membership without a vendor registry and ignores inherited keys", () => {
  const capabilities = [{ kind: "connector", surface: "mcp" }]
  const future = { id: "future", capabilities }
  const maps = { ...publicMaps, connectors: { ...publicMaps.connectors, future: { name: "Future connector" } } }
  assert.deepEqual(availabilityFor(future, publicMaps).capabilities[0].runtime, reference)
  assert.deepEqual(availabilityFor(future, maps).capabilities[0].runtime,
    { type: "definition", export: "connectors", key: "future" })
  assert.deepEqual(availabilityFor({ id: "toString", capabilities }, maps).capabilities[0].runtime, reference)
})

test("preserves every discovery tuple without mutating catalog or runtime definitions", () => {
  const original = structuredClone({ catalog, publicMaps })
  const descriptors = catalog.map(entry => availabilityFor(entry, publicMaps))
  assert.deepEqual(descriptors.map(({ id, capabilities }) => ({
    id, capabilities: capabilities.map(({ kind, surface }) => ({ kind, surface })),
  })), catalog.map(({ id, capabilities }) => ({ id, capabilities })))
  const copy = descriptors.find(entry => entry.id === "linear").capabilities
    .find(({ kind }) => kind === "trigger").runtime.events
  assert.notStrictEqual(copy, publicMaps.webhooks.linear.events)
  assert.deepEqual({ catalog, publicMaps }, original)
})

test("records the prototype decision", () => {
  const decision = JSON.parse(readFileSync(new URL("./decision.json", import.meta.url), "utf8"))
  assert.ok(["propose-production-plan", "defer"].includes(decision.outcome))
  assert.ok(decision.reason.trim())
  assert.ok(Array.isArray(decision.openQuestions) && decision.openQuestions.every(question => typeof question === "string"))
})
