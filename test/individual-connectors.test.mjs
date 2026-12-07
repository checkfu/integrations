import assert from "node:assert/strict"
import { test } from "node:test"
import { connectors } from "@checkfu/integrations/connectors"

test("each connector import has the same data as the full connector catalog", async () => {
  for (const [id, connector] of Object.entries(connectors)) {
    const { default: individual, preset } = await import(`@checkfu/integrations/connectors/${id}`)
    assert.deepEqual(individual, connector)
    assert.equal(preset.name, connector.name)
    assert.equal(preset.mcp.url, connector.mcp.url)
  }
})


test("connector presets expose the supported discovered OAuth and bearer grants", async () => {
  const { preset: github } = await import("@checkfu/integrations/connectors/github")
  const { preset: linear } = await import("@checkfu/integrations/connectors/linear")
  const { preset: notion } = await import("@checkfu/integrations/connectors/notion")
  assert.deepEqual(github.mcp.auth, ["bearer"])
  assert.deepEqual(linear.mcp.auth, ["bearer", "oauth"])
  assert.deepEqual(notion.mcp.auth, ["oauth"])
})
