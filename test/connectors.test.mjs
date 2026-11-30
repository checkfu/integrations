import assert from "node:assert/strict"
import { test } from "node:test"
import { connectors } from "@checkfu/integrations/connectors"

test("MCP connector entries have HTTPS endpoints without credentials or query parameters", () => {
  const endpoints = new Set()
  for (const [id, connector] of Object.entries(connectors)) {
    const url = new URL(connector.mcp.url)
    assert.match(id, /^[a-z][a-z0-9-]*$/)
    assert.equal(url.protocol, "https:")
    assert.equal(url.username + url.password + url.search + url.hash, "")
    assert.ok(!endpoints.has(url.href))
    endpoints.add(url.href)
  }
})

test("the Linear connector uses Streamable HTTP with OAuth or a bearer token", () => {
  assert.deepEqual(connectors.linear.mcp, {
    url: "https://mcp.linear.app/mcp",
    transport: "streamable-http",
    auth: ["oauth", "bearer"],
    oauthDefaultScopes: ["read"],
  })
})
