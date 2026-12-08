import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import * as connectors from "@checkfu/integrations/connectors"

const { fromRegistryEntry, mcpUrl } = connectors
const official = JSON.parse(readFileSync(new URL("./fixtures/registry/official.json", import.meta.url), "utf8"))

test("official registry entries become connector definitions without embedded credentials", () => {
  const connectors = official.servers.map(fromRegistryEntry)
  assert.deepEqual(
    connectors.filter(Boolean).map(({ id, tier, mcp }) => [id, tier, mcp.transport, mcp.auth]),
    [
      ["com.earnmoneyasanaiagent/earnmoney", "indexed", "streamable-http", "key"],
      ["com.supersaasanalytics/analytics", "indexed", "streamable-http", "key"],
    ],
  )
  assert.equal(mcpUrl(connectors[0]), "https://earnmoneyasanaiagent.com/mcp")
  assert.deepEqual(connectors[0].credentials, {})
  assert.equal(connectors[1], null)
})

test("requests streamable HTTP over SSE independent of registry listing order", () => {
  const input = {
    name: "com.example/search",
    remotes: [
      { type: "sse", url: "https://mcp.example.com/legacy" },
      { type: "streamable-http", url: "https://mcp.example.com/mcp" },
    ],
  }
  assert.equal(fromRegistryEntry(input)?.mcp.url, "https://mcp.example.com/mcp")
})

test("registry records refuse unsafe and ambiguous remote addresses", () => {
  for (const url of [
    "http://example.com/mcp",
    "https://local.network.internal/mcp",
    "https://127.1/mcp",
    "https://169.254.169.254/mcp",
    "https://[::1]/mcp",
    "https://0x7f000001/mcp",
    "https://user:token@example.com/mcp",
    "https://example.com/mcp?key=fixture",
    "https://example.com/mcp#anchor",
    "https://example.com:444/mcp",
    "https://{host}.example.com/mcp",
    "https://example.com/mcp{path}",
    "https://example.com./mcp",
    "https://example.net\\mcp",
  ]) {
    assert.equal(
      fromRegistryEntry({ name: "com.example/search", remotes: [{ type: "streamable-http", url }] }),
      null,
      url,
    )
  }
  assert.equal(
    fromRegistryEntry({ name: "com.example/search", remotes: [{ type: "stdio", url: "https://example.com/mcp" }] }),
    null,
  )
  assert.equal(
    fromRegistryEntry({
      server: { name: "com.example/search", remotes: [{ type: "sse", url: "https://example.com/mcp" }] },
      _meta: { "io.modelcontextprotocol.registry/official": { status: "deprecated" } },
    }),
    null,
  )
})

test("candidate import requires active domain ownership and deduplicates equivalent address spelling", async () => {
  const { addressKey, candidate, registryOwnsAddress } = await import("../scripts/import-index.mjs")
  const row = candidate(official.servers[0], "2026-12-07")
  assert.equal(row.found, "2026-12-07")
  assert.equal(row.source, "official")
  assert.equal(row.source_id, row.id)
  assert.equal(addressKey("https://MCP.example.com/MCP/"), addressKey("https://mcp.example.com/mcp"))
  assert.equal(registryOwnsAddress("com.example/search", "mcp.example.com"), true)
  assert.equal(registryOwnsAddress("com.example/search", "notexample.com"), false)
  assert.equal(registryOwnsAddress("io.github.example/search", "example.github.io"), false)
  assert.equal(candidate({ ...official.servers[0], _meta: {} }), null)
  const impersonation = structuredClone(official.servers[0])
  impersonation.server.remotes[0].url = "https://example.com/mcp"
  assert.equal(candidate(impersonation), null)
})
