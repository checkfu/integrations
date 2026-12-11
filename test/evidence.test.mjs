import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { catalog } from "@checkfu/integrations/catalog"
import { parse } from "yaml"
import { nativeWebhookEvidence } from "../scripts/evidence.mjs"

const testDirectory = new URL("./", import.meta.url)
const vendorTests = readdirSync(testDirectory)
  .filter(file => file === "vendor.test.mjs" || file.endsWith("-webhook.test.mjs"))
  .map(file => readFileSync(new URL(file, testDirectory), "utf8"))
  .join("\n")

const definition = id =>
  parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8"))

test("every webhook source credited to a vendor SDK is named in a vendor test", () => {
  const missing = Object.entries(nativeWebhookEvidence)
    .filter(([id, evidence]) => evidence === "sdk" && !vendorTests.includes(`"${id}"`))
    .map(([id]) => id)
  assert.deepEqual(missing, [])
})

const webhookTests = readdirSync(testDirectory)
  .filter(file => file.includes("webhook") && file.endsWith(".test.mjs"))
  .map(file => readFileSync(new URL(file, testDirectory), "utf8"))
  .join("\n")

test("every webhook source credited to an example has documented examples", () => {
  for (const [id, evidence] of Object.entries(nativeWebhookEvidence)) {
    if (evidence !== "example") continue
    const examples = definition(id).reference.surfaces.events?.examples ?? []
    assert.ok(
      examples.length > 0 || webhookTests.includes(`verifyWebhook("${id}"`),
      `${id} has neither events.examples nor a webhook test that verifies it`,
    )
    for (const example of examples) {
      assert.match(example.source, /^https:\/\//u, `${id} has an example without an https source`)
    }
  }
})

test("no supported webhook lacks evidence", () => {
  const unsupported = catalog.flatMap(entry => entry.capabilities
    .filter(capability => capability.surface === "webhook" && capability.supported && capability.evidence === "none")
    .map(() => entry.id))
  assert.deepEqual(unsupported, [])
})
