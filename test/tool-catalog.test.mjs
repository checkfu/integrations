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

test("match all keeps exact callable names first and requires every term", () => {
  const names = query => searchToolCatalog(entries, query, { match: "all" }).items.map(({ name }) => name)
  assert.deepEqual(names("lookupIssue"), ["lookupIssue", "mcp__tracker__lookup_issue"])
  assert.deepEqual(names("lookup_issue"), names("lookup-issue"))
  assert.deepEqual(names("look issue"), [
    "lookupIssue", "mcp__tracker__lookup_issue", "find", "get_item",
  ])
  assert.equal(searchToolCatalog(entries, "lookupIssue").items[0], entries[2])
  assert.deepEqual(names("nothing matches"), [])
  assert.deepEqual(names("GitHub"), [])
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

const design = [
  { name: "list_artboards", description: "Show every artboard in the file." },
  { name: "update_styles", description: "Change shared text styles." },
  { name: "create_artboard", description: "Add an artboard to the canvas." },
  { name: "delete_artboard" },
]

const names = (tools, query, options) => searchToolCatalog(tools, query, options).items.map(({ name }) => name)

test("matches GitHub as one word or as camel case parts", () => {
  const tools = [
    { name: "search_code", title: "Search GitHub code" },
    { name: "mcp__github__create_issue" },
    { name: "list_projects" },
  ]
  assert.deepEqual(names(tools, "GitHub"), ["mcp__github__create_issue", "search_code"])
  assert.deepEqual(names(tools, "github"), ["mcp__github__create_issue", "search_code"])
  assert.deepEqual(names(tools, "git hub"), ["search_code", "mcp__github__create_issue"])
})

test("ranks partial matches instead of requiring every term", () => {
  const tools = [
    { name: "listIssues", description: "List issues in a GitHub repository." },
    { name: "createIssue", description: "Create an issue in a GitHub repository." },
    { name: "createRelease" },
  ]
  assert.equal(names(tools, "Emulated GitHub createIssue")[0], "createIssue")
  assert.deepEqual(names(design, "make a new artboard").slice(0, 1), ["create_artboard"])
  assert.deepEqual(names(design, "create artboard and update styles").slice(0, 2), [
    "update_styles", "create_artboard",
  ])
  assert.deepEqual(names(design, "artboards"), ["list_artboards", "create_artboard", "delete_artboard"])
  assert.deepEqual(names(design, "removing artboard")[0], "delete_artboard")
})

test("ignores stop words and keeps input order for ties", () => {
  assert.deepEqual(searchToolCatalog(design, "the tools for my api"), { items: [], total: 0, nextOffset: null })
  assert.deepEqual(names(design, "the artboard"), names(design, "artboard"))
  const tied = [{ name: "b_search" }, { name: "a_search" }, { name: "c_search" }]
  assert.deepEqual(names(tied, "search"), ["b_search", "a_search", "c_search"])
  assert.deepEqual(names(design, "update_styles"), ["update_styles"])
})
