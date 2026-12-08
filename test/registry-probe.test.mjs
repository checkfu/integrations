import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { classifyMcp, isPublicAddress, qualifiedObservation } from "../scripts/mcp-probe.mjs"

test("a missing exact registry ID fails before any probes", () => {
  const script = fileURLToPath(new URL("../scripts/probe-index.mjs", import.meta.url))
  const run = spawnSync(process.execPath, [script, "--id", "invalid.invalid/missing", "--sample"], {
    encoding: "utf8",
    timeout: 5_000,
  })
  assert.equal(run.status, 1)
  assert.equal(run.stdout, "")
  assert.match(run.stderr, /No registry entries for invalid\.invalid\/missing/u)
})

test("registry probes permit only globally routable DNS answers", () => {
  for (const address of [
    "0.0.0.0",
    "10.0.0.1",
    "100.64.0.1",
    "127.0.0.1",
    "169.254.169.254",
    "172.16.0.1",
    "192.168.1.1",
    "224.0.0.1",
    "::",
    "::1",
    "::ffff:8.8.8.8",
    "2001:db8::1",
    "2002:a00:1::1",
    "fc00::1",
    "fe80::1",
    "3fff::1",
  ]) {
    assert.equal(isPublicAddress(address), false, address)
  }
  assert.equal(isPublicAddress("1.1.1.1"), true)
  assert.equal(isPublicAddress("2606:4700:4700::1111"), true)
})

const row = { url: "https://example.com/mcp", transport: "streamable-http", auth: "unknown" }
const result = (status, body = "", headers = {}) => ({ status, body, headers: new Headers(headers) })
const initialized = {
  jsonrpc: "2.0",
  id: 1,
  result: { protocolVersion: "2025-11-25", capabilities: {}, serverInfo: { name: "Example", version: "1" } },
}

test("an MCP endpoint must answer with the protocol before its public handshake is recorded", async () => {
  assert.equal(
    await classifyMcp(row, async () =>
      result(200, JSON.stringify(initialized), { "content-type": "application/json" }),
    ),
    "none",
  )
  assert.equal(
    await classifyMcp(row, async () =>
      result(200, "data: " + JSON.stringify(initialized) + "\n\n", { "content-type": "text/event-stream" }),
    ),
    "none",
  )
  assert.equal(await classifyMcp(row, async () => result(200, "hello", { "content-type": "text/html" })), null)
  assert.equal(await classifyMcp(row, async () => result(302, "", { location: "https://example.com/moved" })), null)
  assert.equal(await classifyMcp({ ...row, auth: "key" }, async () => result(401)), "key")
  assert.equal(await classifyMcp(row, async () => result(401)), null)
})

test("a public handshake can still advertise OAuth for tool calls", async () => {
  const server = { ...row, url: "https://people.googleapis.com/mcp/v1" }
  const calls = []
  const registration = await classifyMcp(server, async (url, request) => {
    calls.push([url, request.method, new Headers(request.headers).has("authorization")])
    if (url === server.url) {
      assert.equal(JSON.parse(request.body).method, "initialize")
      return result(200, JSON.stringify(initialized), { "content-type": "application/json" })
    }
    if (url === "https://people.googleapis.com/.well-known/oauth-protected-resource/mcp/v1") {
      return result(
        200,
        JSON.stringify({
          resource: server.url,
          authorization_servers: ["https://accounts.google.com/"],
        }),
        { "content-type": "application/json" },
      )
    }
    assert.equal(url, "https://accounts.google.com/.well-known/oauth-authorization-server")
    return result(
      200,
      JSON.stringify({
        issuer: "https://accounts.google.com",
        authorization_endpoint: "https://accounts.google.com/o/oauth2/v2/auth",
        token_endpoint: "https://oauth2.googleapis.com/token",
      }),
      { "content-type": "application/json" },
    )
  })
  assert.equal(registration, "preregistered")
  assert.deepEqual(calls, [
    [server.url, "POST", false],
    ["https://people.googleapis.com/.well-known/oauth-protected-resource/mcp/v1", "GET", false],
    ["https://accounts.google.com/.well-known/oauth-authorization-server", "GET", false],
  ])
})

test("OAuth registration comes from unauthenticated, resource-bound metadata", async () => {
  const requests = []
  const answers = [
    result(401, "", { "www-authenticate": 'Bearer resource_metadata="https://example.com/discovery"' }),
    result(200, JSON.stringify({ resource: row.url, authorization_servers: ["https://auth.example.com/path"] }), {
      "content-type": "application/json",
    }),
    result(
      200,
      JSON.stringify({
        issuer: "https://auth.example.com/path",
        authorization_endpoint: "https://auth.example.com/authorize",
        token_endpoint: "https://auth.example.com/token",
        client_id_metadata_document_supported: true,
      }),
      { "content-type": "application/json" },
    ),
  ]
  const registration = await classifyMcp(row, async (url, request) => {
    requests.push([url, request.method, request.headers])
    return answers.shift()
  })
  assert.equal(registration, "client_id_document")
  assert.deepEqual(
    requests.map(([url, method]) => [url, method]),
    [
      [row.url, "POST"],
      ["https://example.com/discovery", "GET"],
      ["https://auth.example.com/.well-known/oauth-authorization-server/path", "GET"],
    ],
  )
  assert.ok(requests.every(([, , headers]) => !new Headers(headers).has("authorization")))
  let count = 0
  assert.equal(
    await classifyMcp(row, async () => {
      ++count
      return result(401, "", { "www-authenticate": 'Bearer resource_metadata="https://169.254.169.254/latest"' })
    }),
    null,
  )
  assert.equal(count, 1)
})

test("prior successful entries become gone after four unsuccessful weeks and can recover", () => {
  const active = qualifiedObservation(row, "none", "2026-11-01")
  let updated = active
  for (const date of ["2026-11-08", "2026-11-08", "2026-11-15", "2026-11-22"]) {
    updated = qualifiedObservation(row, null, date, updated)
    assert.equal(updated.status, "stale")
  }
  updated = qualifiedObservation(row, null, "2026-11-29", updated)
  assert.equal(updated.status, "gone")
  assert.equal(updated.registration, "none")
  assert.equal(qualifiedObservation(row, "key", "2026-12-06", updated).status, "active")
  assert.equal(qualifiedObservation(row, null, "2026-11-29"), null)
})

test("the verified index keeps curated precedence and requires probe evidence", async () => {
  const { verifiedIndex } = await import("../scripts/index-records.mjs")
  const entry = {
    id: "com.example/search",
    name: "Example",
    domain: "mcp.example.com",
    url: "https://mcp.example.com/mcp",
    transport: "streamable-http",
    auth: "unknown",
    source: "official",
    source_id: "com.example/search",
    found: "2026-12-01",
    checked: "2026-12-07",
    registration: "none",
    status: "active",
    failedWeeks: 0,
  }
  assert.deepEqual(verifiedIndex(JSON.stringify(entry), ["https://mcp.example.com/MCP/"]), [])
  assert.equal(verifiedIndex(JSON.stringify(entry), [])[0].tier, "indexed")
  assert.throws(() => verifiedIndex(JSON.stringify({ ...entry, checked: undefined }), []), /Invalid indexed connector/u)
  assert.throws(
    () => verifiedIndex(JSON.stringify({ ...entry, registration: "unknown" }), []),
    /Invalid indexed connector/u,
  )
  assert.throws(
    () => verifiedIndex(JSON.stringify(entry) + "\n" + JSON.stringify(entry), []),
    /Duplicate indexed address/u,
  )
})

test("the index stays out of the connector entry point and within its compressed budget", async () => {
  const { readFile } = await import("node:fs/promises")
  const { gzipSync } = await import("node:zlib")
  const { indexedConnectors } = await import("@checkfu/integrations/index")
  assert.equal(new Set(indexedConnectors.map(({ url }) => url)).size, indexedConnectors.length)
  const dist = new URL("../dist/", import.meta.url)
  const files = await Promise.all(
    ["connectors.js", "generated/connectors.js", "generated/index.js"].map(file => readFile(new URL(file, dist))),
  )
  assert.ok(files.slice(0, 2).every(source => !source.includes("generated/index")))
  assert.ok(gzipSync(Buffer.concat(files.slice(0, 2))).length <= 64 * 1024, "connector entry points exceed 64 KiB gzip")
  assert.ok(gzipSync(files[2]).length <= 160 * 1024, "index data exceeds 160 KiB gzip")
})

test("refreshes preserve first discovery and count consecutive unsuccessful weeks", () => {
  const original = { ...row, found: "2026-11-01" }
  const rediscovered = { ...row, found: "2026-12-01" }
  const checked = qualifiedObservation(original, "none", "2026-11-02")
  const updated = qualifiedObservation(rediscovered, "none", "2026-12-01", checked)
  assert.equal(updated.found, "2026-11-01")
  assert.equal(updated.checked, "2026-12-01")
  let failed = qualifiedObservation(rediscovered, null, "2026-12-07", updated)
  assert.equal(failed.found, "2026-11-01")
  for (const date of ["2027-01-04", "2027-01-11", "2027-01-18"]) {
    failed = qualifiedObservation(rediscovered, null, date, failed)
  }
  assert.equal(failed.status, "stale")
  const gone = qualifiedObservation(rediscovered, null, "2027-01-25", failed)
  assert.equal(gone.status, "gone")
  assert.equal(qualifiedObservation(rediscovered, null, "2027-03-01", gone).status, "gone")
})
