import assert from "node:assert/strict"
import { test } from "node:test"
import { searchToolCatalog } from "@checkfu/integrations/tool-catalog"

const entries = [
  { name: "get_item", description: "Look up an issue in the backlog." },
  { name: "find", title: "Look up an issue" },
  { name: "lookupIssue", inputSchema: { type: "object" } },
  { name: "mcp__tracker__lookup_issue" },
  { name: "list_issue" },
]

test("keeps exact callable names first and ranks names above titles and descriptions", () => {
  const names = query => searchToolCatalog(entries, query).items.map(({ name }) => name)
  assert.deepEqual(names("lookupIssue"), ["lookupIssue", "mcp__tracker__lookup_issue"])
  assert.deepEqual(names("lookup_issue"), names("lookup-issue"))
  assert.deepEqual(names("look issue"), [
    "lookupIssue", "mcp__tracker__lookup_issue", "find", "get_item",
  ])
  assert.equal(searchToolCatalog(entries, "lookupIssue").items[0], entries[2])
})

test("returns stable pages and includes every match once", () => {
  assert.deepEqual(searchToolCatalog(entries, "issue", { limit: 2 }), {
    items: entries.slice(2, 4), total: 5, nextOffset: 2,
  })
  assert.deepEqual(searchToolCatalog(entries, "issue", { limit: 2, offset: 2 }), {
    items: [entries[4], entries[1]], total: 5, nextOffset: 4,
  })
  assert.deepEqual(searchToolCatalog(entries, "issue", { limit: 2, offset: 4 }), {
    items: [entries[0]], total: 5, nextOffset: null,
  })
  assert.deepEqual(searchToolCatalog(entries, "issue", { offset: 5 }), {
    items: [], total: 5, nextOffset: null,
  })
})

test("lists in input order for empty queries and reports empty results explicitly", () => {
  assert.deepEqual(searchToolCatalog(entries, "  ", { limit: 2 }), {
    items: entries.slice(0, 2), total: 5, nextOffset: 2,
  })
  const empty = { items: [], total: 0, nextOffset: null }
  assert.deepEqual(searchToolCatalog([], ""), empty)
  assert.deepEqual(searchToolCatalog(entries, "nothing matches"), empty)
  assert.deepEqual(searchToolCatalog(entries, "???"), empty)
})

test("bounds page inputs and searchable fields", () => {
  assert.throws(() => searchToolCatalog(entries, "x".repeat(257)), RangeError)
  assert.throws(() => searchToolCatalog(entries, "issue", { offset: -1 }), RangeError)
  assert.throws(() => searchToolCatalog(entries, "issue", { limit: 2.5 }), RangeError)
  assert.throws(() => searchToolCatalog(entries, "issue", { limit: 101 }), RangeError)
  const entry = { name: "read", description: "x".repeat(4096) + " excluded" }
  assert.deepEqual(searchToolCatalog([entry], "excluded").items, [])
  assert.deepEqual(searchToolCatalog([entry], "read").items, [entry])
})
