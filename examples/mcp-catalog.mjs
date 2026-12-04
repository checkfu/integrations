import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client"
import { connectors } from "@checkfu/integrations/connectors"
import { searchToolCatalog } from "@checkfu/integrations/tool-catalog"
import { exactTool, startCatalogFixture } from "./mcp-catalog-fixture.mjs"

async function previewCatalog(transport, query, callableName) {
  const client = new Client({ name: "Catalog preview", version: "1.0.0" })
  try {
    await client.connect(transport)
    const catalog = []
    const cursors = new Set()
    let cursor
    do {
      const page = await client.listTools(cursor === undefined ? undefined : { cursor })
      catalog.push(...page.tools)
      cursor = page.nextCursor
      if (cursor !== undefined) {
        if (cursors.has(cursor) || cursors.size >= 19) throw new Error("Catalog pagination did not finish.")
        cursors.add(cursor)
      }
    } while (cursor !== undefined)

    const matches = searchToolCatalog(catalog, query, { limit: 1 })
    const more = matches.nextOffset === null
      ? null
      : searchToolCatalog(catalog, query, { offset: matches.nextOffset, limit: 1 })
    const exact = searchToolCatalog(catalog, callableName).items.find(tool => tool.name === callableName)
    assert.ok(exact, `No tool called ${callableName}`)
    assert.equal(exact, catalog.find(tool => tool.name === callableName))
    return { matches, more, exact }
  } finally {
    await client.close()
  }
}

const { name, mcp: { url, transport, auth } } = connectors.linear
assert.equal(transport, "streamable-http")
assert.ok(auth.includes("bearer"))
const token = randomUUID()
const fixture = await startCatalogFixture(token)
try {
  // Supply the endpoint and optional authorization in your transport.
  const choices = [
    { route: "authenticated", requestInit: { headers: { Authorization: `Bearer ${token}` } } },
    { route: "public", requestInit: {} },
  ]
  const results = []
  for (const { route, requestInit } of choices) {
    const connection = new StreamableHTTPClientTransport(new URL(route, fixture.url), { requestInit })
    const { matches, more, exact } = await previewCatalog(connection, "list issues", "listIssues")
    assert.deepEqual(matches.items.map(tool => tool.name), ["listIssues"])
    assert.deepEqual(more?.items.map(tool => tool.name), ["archiveProject"])
    assert.equal(more?.nextOffset, null)
    assert.deepEqual(exact, exactTool)
    const lists = fixture.calls.filter(call => call.path === `/${route}` && call.method === "tools/list")
    assert.deepEqual(lists.map(call => call.cursor), [undefined, "second"])
    assert.deepEqual(lists.map(call => call.authorization), Array(2).fill(requestInit.headers?.Authorization))
    results.push({ route, listedPages: lists.length, matches: [matches.items[0].name, more.items[0].name], exact })
  }
  const toolCalls = fixture.calls.filter(call => call.method === "tools/call").length
  assert.equal(toolCalls, 0)
  console.log(JSON.stringify({ connector: { name, url, transport, auth }, results, toolCalls }, null, 2))
} finally {
  await fixture.close()
}
