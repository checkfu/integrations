import assert from "node:assert/strict"
import { test } from "node:test"
import { connectors, mcpUrl } from "@checkfu/integrations/connectors"
import { mcpSetup, mcpSetupUrl } from "@checkfu/integrations/mcp-setup"

test("the setup catalog resolves the same curated addresses and settings", () => {
  for (const [id, connector] of Object.entries(connectors)) {
    const setup = mcpSetup(id)
    assert.ok(setup, id)
    assert.equal(setup.name, connector.name)
    const names = new Set((connector.mcp.url.match(/\{[^{}]+\}/gu) ?? [])
      .map(reference => reference.slice(1, -1).replace(/^settings\./u, "").split(".")[0]))
    assert.deepEqual(setup.settings.map(setting => setting.id).sort(), [...names].sort(), id)
    let expected
    try {
      expected = mcpUrl(id)
    } catch {
      assert.throws(() => mcpSetupUrl(id), undefined, id)
      continue
    }
    assert.equal(mcpSetupUrl(id), expected, id)
  }
  assert.equal(mcpSetup("toString"), undefined)
  assert.equal(mcpSetupUrl("gitlab", { host: "gitlab.example.org" }), "https://gitlab.example.org/api/v4/mcp")
})
