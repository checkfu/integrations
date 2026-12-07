import assert from "node:assert/strict"
import { mkdtemp, readFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { setTimeout as pause } from "node:timers/promises"
import { test } from "node:test"
import { catalog } from "@checkfu/integrations/catalog"
import { connectors } from "@checkfu/integrations/connectors"
import { mcpSetup } from "@checkfu/integrations/mcp-setup"
import { curatedMcpInputs, formatCuratedMcpSummary, reportCuratedMcp, writeCuratedMcpReport } from "../scripts/curated-mcp-discovery.mjs"
import { classifyMcp } from "../scripts/mcp-probe.mjs"

const capability = (surface, supported = true) => ({ kind: "connector", surface, supported })
const entry = (id, surface = "mcp", supported = true) => ({ id, capabilities: [capability(surface, supported)] })
const setup = (url, authentication = [], settings = []) => ({ url, authentication, settings })
const response = (status, body = "", headers = {}) => ({ status, body, headers: new Headers(headers) })
const json = payload => response(200, JSON.stringify(payload), { "content-type": "application/json" })
const initialized = { jsonrpc: "2.0", id: 1, result: { protocolVersion: "2025-11-25", serverInfo: { name: "Example" } } }

test("the installed curated catalog supplies addresses, auth methods, and registration declarations", () => {
  const inputs = curatedMcpInputs()
  const expected = catalog.filter(({ capabilities }) => capabilities.some(item => item.surface === "mcp"))
  assert.deepEqual(inputs.map(({ id }) => id), expected.map(({ id }) => id).sort())
  assert.ok(inputs.length > 0)
  for (const row of inputs) {
    assert.equal(row.declaredRegistration, connectors[row.id].mcp.registration ?? null)
    if (/[{}]/u.test(mcpSetup(row.id).url)) {
      assert.equal(row.skipReason, "address_template")
      assert.equal(row.url, mcpSetup(row.id).url)
    } else {
      assert.ok(row.url?.startsWith("https://"))
      assert.equal(row.skipReason, null)
    }
  }
})

test("input selection rejects unsafe addresses and leaves defaulted templates unprobed", async () => {
  const installed = {
    templated: setup("https://{host}/mcp", [{ kind: "oauth" }], [{ id: "host", default: "vendor.com" }]),
    http: setup("http://vendor.com/mcp"),
    ip: setup("https://127.0.0.1/mcp"),
    password: setup("https://private:password@vendor.com/mcp"),
    query: setup("https://vendor.com/mcp?key=not-probed"),
    fixed: setup("https://VENDOR.com/mcp", [{ kind: "oauth" }, { kind: "header", format: "bearer" }, { kind: "oauth" }]),
  }
  const entries = [
    entry("api", "api"), entry("http"), entry("ip"), entry("password"), entry("query"), entry("templated"),
    entry("unsupported", "mcp", false), entry("unconfigured"), entry("fixed"),
  ]
  const inputs = curatedMcpInputs(entries, id => installed[id], { fixed: { mcp: { registration: "preregistered" } } })
  assert.deepEqual(inputs.find(({ id }) => id === "fixed"), {
    id: "fixed", url: "https://vendor.com/mcp", declaredRegistration: "preregistered",
    declaredAuthentication: ["bearer", "oauth"], skipReason: null,
  })
  assert.deepEqual(inputs.filter(({ skipReason }) => skipReason === "address_refused").map(({ id, url }) => [id, url]),
    [["http", null], ["ip", null], ["password", null], ["query", null]])
  assert.equal(inputs.find(({ id }) => id === "templated").skipReason, "address_template")
  const report = await reportCuratedMcp(inputs, url => {
    assert.equal(url, "https://vendor.com/mcp")
    return response(429)
  })
  assert.equal(report.summary.unprobed, 7)
  assert.equal(report.summary.inconclusive, 1)
  assert.equal(report.entries.find(({ id }) => id === "fixed").initialHttpStatus, 429)
  assert.equal(JSON.stringify(report).includes("private:password"), false)
  assert.equal(JSON.stringify(report).includes("key=not-probed"), false)
  await assert.rejects(reportCuratedMcp([], () => assert.fail("unexpected request")), /No curated MCP connectors found/u)
})

test("the report observes public registration without credentials or tool calls and deduplicates addresses", async t => {
  const primary = "https://vendor.com/mcp"
  const refused = "https://other-vendor.com/mcp"
  const metadata = "https://vendor.com/discovery"
  const issuer = "https://login.vendor.com"
  const inputs = curatedMcpInputs([entry("a"), entry("b"), entry("key")],
    id => id === "key" ? setup(refused, [{ kind: "header", format: "raw" }]) : setup(primary, [{ kind: "oauth" }]),
    { a: { mcp: { registration: "dynamic" } }, b: { mcp: { registration: "preregistered" } } })
  const calls = []
  const report = await reportCuratedMcp(inputs, (url, request) => {
    calls.push([url, request.method])
    const headers = new Headers(request.headers)
    assert.equal(headers.has("authorization"), false)
    assert.equal(headers.has("cookie"), false)
    if (url === primary) {
      assert.equal(JSON.parse(request.body).method, "initialize")
      return response(401, "", { "www-authenticate": `Bearer resource_metadata="${metadata}"` })
    }
    if (url === refused) {
      assert.equal(JSON.parse(request.body).method, "initialize")
      return response(401)
    }
    assert.equal(request.body, undefined)
    if (url === metadata) return json({ resource: primary, authorization_servers: [issuer] })
    assert.equal(url, issuer + "/.well-known/oauth-authorization-server")
    return json({
      issuer, authorization_endpoint: issuer + "/authorize", token_endpoint: issuer + "/token",
      registration_endpoint: issuer + "/register",
    })
  }, { now: new Date("2026-12-07T04:34:00Z") })
  assert.equal(calls.filter(([url]) => url === primary).length, 1)
  assert.deepEqual(calls.slice().sort(), [[primary, "POST"], [refused, "POST"], [metadata, "GET"],
    [issuer + "/.well-known/oauth-authorization-server", "GET"]].sort())
  assert.deepEqual(report.summary, { curated: 3, uniqueTargets: 2, observed: 2, inconclusive: 1, unprobed: 0, mismatches: 1 })
  assert.equal(report.checkedAt, "2026-12-07T04:34:00.000Z")
  assert.deepEqual(report.entries.map(row => [row.id, row.observedRegistration, row.status]), [
    ["a", "dynamic", "observed"], ["b", "dynamic", "observed"], ["key", null, "inconclusive"],
  ])
  const summary = formatCuratedMcpSummary(report)
  assert.match(summary, /2026-12-07T04:34:00.000Z/u)
  assert.match(summary, /\| b \| oauth \| preregistered \| dynamic \| declaration differs \|/u)
  assert.match(summary, /\| key \| header \| — \| — \| inconclusive \(HTTP 401\) \|/u)
  const directory = await mkdtemp(join(tmpdir(), "curated-mcp-discovery-"))
  t.after(() => rm(directory, { force: true, recursive: true }))
  await writeCuratedMcpReport(directory, report)
  assert.deepEqual(JSON.parse(await readFile(join(directory, "curated-mcp-discovery.json"), "utf8")), report)
  assert.equal(await readFile(join(directory, "curated-mcp-discovery.md"), "utf8"), summary)
})

test("strict discovery leaves blocked or malformed metadata inconclusive", async () => {
  const url = "https://vendor.com/mcp"
  const row = { url, auth: "key", transport: "streamable-http" }
  for (const metadata of [response(403), response(503), json({}), response(200, "<html>", { "content-type": "text/html" })]) {
    const send = address => address === url ? json(initialized) : metadata
    assert.equal(await classifyMcp(row, send), "none")
    assert.equal(await classifyMcp(row, send, { strictDiscovery: true }), null)
  }
  assert.equal(await classifyMcp(row, target => target === url ? json(initialized) : response(404), { strictDiscovery: true }), "none")
  assert.equal(await classifyMcp(row, () => response(401)), "key")
  assert.equal(await classifyMcp(row, () => response(401), { strictDiscovery: true }), null)
})

test("invalid challenge or registration addresses cannot imply a curated registration mode", async () => {
  const url = "https://vendor.com/mcp"
  const row = { url, auth: "unknown", transport: "streamable-http" }
  const unsafeChallenge = {
    "content-type": "application/json",
    "www-authenticate": 'Bearer resource_metadata="https://127.0.0.1/resource"',
  }
  assert.equal(await classifyMcp(row, address => {
    assert.equal(address, url)
    return response(200, JSON.stringify(initialized), unsafeChallenge)
  }, { strictDiscovery: true }), null)

  const metadata = "https://vendor.com/.well-known/oauth-protected-resource/mcp"
  const issuer = "https://login.vendor.com"
  const send = address => {
    if (address === url) return json(initialized)
    if (address === metadata) return json({ resource: url, authorization_servers: [issuer] })
    assert.equal(address, issuer + "/.well-known/oauth-authorization-server")
    return json({
      issuer, authorization_endpoint: issuer + "/authorize", token_endpoint: issuer + "/token",
      registration_endpoint: "http://login.vendor.com/register",
    })
  }
  assert.equal(await classifyMcp(row, send), "preregistered")
  assert.equal(await classifyMcp(row, send, { strictDiscovery: true }), null)
})

test("discovery limits concurrent targets and counts request failures as inconclusive", async () => {
  const entries = Array.from({ length: 30 }, (_, i) => entry(`id-${i}`))
  const inputs = curatedMcpInputs(entries, id => setup(`https://vendor.com/${id}`), {})
  let inFlight = 0
  let peak = 0
  const report = await reportCuratedMcp(inputs, async () => {
    peak = Math.max(peak, ++inFlight)
    await pause(0)
    inFlight--
    throw new Error("fixture connection failure")
  })
  assert.equal(peak, 12)
  assert.equal(report.summary.inconclusive, entries.length)
  assert.ok(report.entries.every(item => item.reason === "request_failed"))
})
