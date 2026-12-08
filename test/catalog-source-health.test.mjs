import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { staleSourceLines } from "../scripts/catalog-yaml.mjs"
import {
  groupSourceLinks,
  probeSourceLink,
  reportSourceHealth,
  sourceCutoff,
  trackedCatalogSources,
} from "../scripts/catalog-source-health.mjs"

const citation = (url, read = "2025-02-28", path = "services/example.yaml", area = "api") => ({ path, area, read, url })
const reply = (status, headers) => ({ status, headers: new Headers(headers), body: "" })

test("the cutoff is the same UTC calendar day last year, clamped on leap day", () => {
  const cutoff = sourceCutoff(new Date("2024-02-29T23:59:59Z"))
  assert.equal(cutoff.toISOString(), "2023-02-28T00:00:00.000Z")
  assert.equal(sourceCutoff(new Date("2025-03-01T00:00:00Z")).toISOString(), "2024-03-01T00:00:00.000Z")
  assert.deepEqual(
    staleSourceLines(
      [
        citation("https://vendor.com/a", "2023-02-28"),
        citation("https://vendor.com/b", "2023-02-27"),
        citation("https://vendor.com/c", "2022-12-17"),
        citation("https://vendor.com/d", "2023-03-01"),
      ],
      cutoff,
    ),
    [
      "2022-12-17 services/example.yaml api https://vendor.com/c",
      "2023-02-27 services/example.yaml api https://vendor.com/b",
    ],
  )
})

test("only tracked curated service and provider YAML supplies citations", async t => {
  const folder = await mkdtemp(join(tmpdir(), "catalog-health-git-"))
  t.after(() => rm(folder, { recursive: true, force: true }))
  const git = (...args) => execFileSync("git", args, { cwd: folder })
  git("init", "-q")
  const files = {
    "catalog/services/example.yaml": `format: 1
id: example
name: Example Service
reference:
  domain: vendor.com
  credentials: {}
  categories: [documents]
  surfaces:
    api:
      type: discovery
      url: https://vendor.com/operation
  sources:
    api:
      read: 2025-02-28
      from: [https://vendor.com/documentation#section]
`,
    "catalog/providers/example.yaml": `format: 1
id: example
name: Example Provider
reference:
  domain: vendor.com
  kind: direct
  credentials: {}
  speaks:
    - format: openai_chat
      base_url: https://vendor.com/provider
      send: { header: Authorization, value: "Bearer example" }
  sources:
    provider:
      read: 2025-02-28
      from: [https://vendor.com/provider-manual]
`,
    "catalog/services/untracked.yaml": "must not be read",
    "catalog/providers/ignored.txt": "must not be read",
    "catalog/index/indexed.yaml": "must not be read",
    "catalog/services/nested/ignored.yaml": "must not be read",
  }
  for (const [path, value] of Object.entries(files)) {
    await mkdir(join(folder, path, ".."), { recursive: true })
    await writeFile(join(folder, path), value)
  }
  git("add", "catalog", ":!catalog/services/untracked.yaml")
  assert.deepEqual(await trackedCatalogSources(folder), [
    citation("https://vendor.com/provider-manual", "2025-02-28", "providers/example.yaml", "provider"),
    citation("https://vendor.com/documentation#section"),
  ])

  const output = []
  await reportSourceHealth(folder, url => (url.endsWith("provider-manual") ? reply(405) : reply(404)), {
    now: new Date("2026-03-01T12:00:00Z"),
    log: line => output.push(line),
  })
  assert.deepEqual(output, [
    "Sources read before 2025-03-01 (one UTC calendar year ago): 2 of 2",
    "2025-02-28 providers/example.yaml provider https://vendor.com/provider-manual",
    "2025-02-28 services/example.yaml api https://vendor.com/documentation#section",
    "UNCONFIRMED https://vendor.com/provider-manual: HEAD unavailable (HTTP 405)",
    "  providers/example.yaml provider",
    "MISSING https://vendor.com/documentation: HTTP 404",
    "  services/example.yaml api",
    "HEAD checks: 2 unique links, 0 answered, 1 missing, 1 unconfirmed. Document contents were not checked.",
  ])
})

test("an empty checkout never prints a successful scan", async t => {
  const folder = await mkdtemp(join(tmpdir(), "empty-catalog-git-"))
  t.after(() => rm(folder, { recursive: true, force: true }))
  execFileSync("git", ["init", "-q"], { cwd: folder })
  await assert.rejects(
    reportSourceHealth(folder, () => assert.fail("unexpected request"), {
      log: () => assert.fail("unexpected report"),
    }),
    /No tracked curated source citations found/u,
  )
})

test("link grouping deduplicates anchors and preserves query strings and citations", () => {
  const first = citation("https://VENDOR.com/docs?view=a#first")
  const second = citation("https://vendor.com/docs?view=a#second", "2025-02-27", "providers/example.yaml", "api")
  const third = citation("https://vendor.com/docs?view=b")
  const refused = citation("https://127.0.0.1/docs#redirect")
  assert.deepEqual(groupSourceLinks([first, second, third, first, refused]), [
    { url: "https://vendor.com/docs?view=a", citations: [first, second] },
    { url: "https://vendor.com/docs?view=b", citations: [third] },
    { url: null, citations: [refused] },
  ])
})

test("a source HEAD distinguishes missing, refusal, transient errors, and empty responses", async () => {
  const url = "https://vendor.com/docs"
  const cases = [
    [reply(200, { "content-length": "36" }), "answered", "HTTP 200"],
    [reply(200), "answered", "HTTP 200"],
    [reply(200, { "content-length": "00" }), "unconfirmed", "empty response (HTTP 200)"],
    [reply(204), "unconfirmed", "empty response (HTTP 204)"],
    [reply(404), "missing", "HTTP 404"],
    [reply(410), "missing", "HTTP 410"],
    [reply(405), "unconfirmed", "HEAD unavailable (HTTP 405)"],
    [reply(501), "unconfirmed", "HEAD unavailable (HTTP 501)"],
    [reply(403), "unconfirmed", "access refused (HTTP 403)"],
    [reply(429), "unconfirmed", "transient response (HTTP 429)"],
    [reply(503), "unconfirmed", "transient response (HTTP 503)"],
    [null, "unconfirmed", "destination refused or DNS unavailable"],
  ]
  for (const [response, status, detail] of cases) {
    assert.deepEqual(
      await probeSourceLink(url, (target, options) => {
        assert.equal(target, url)
        assert.equal(options.method, "HEAD")
        assert.equal(options.body, undefined)
        return response
      }),
      { status, detail },
    )
  }
  assert.deepEqual(
    await probeSourceLink(url, () => {
      throw new DOMException("fixture timeout", "TimeoutError")
    }),
    { status: "unconfirmed", detail: "request timed out" },
  )
  assert.deepEqual(
    await probeSourceLink(url, () => {
      throw new Error("fixture network error")
    }),
    { status: "unconfirmed", detail: "request failed" },
  )
})

test("redirects preserve HEAD, refuse unsafe destinations and stop after a bounded chain", async () => {
  const url = "https://vendor.com/docs"
  const calls = []
  assert.deepEqual(
    await probeSourceLink(url, (target, { method }) => {
      calls.push({ target, method })
      return calls.length === 1 ? reply(303, { location: "https://docs.vendor.com/manual#entry" }) : reply(410)
    }),
    { status: "missing", detail: "HTTP 410" },
  )
  assert.deepEqual(calls, [
    { target: url, method: "HEAD" },
    { target: "https://docs.vendor.com/manual", method: "HEAD" },
  ])
  for (const location of ["http://vendor.com/docs", "https://127.0.0.1/admin", "https://user@vendor.com/docs"]) {
    let requests = 0
    assert.deepEqual(
      await probeSourceLink(url, () => {
        requests++
        return reply(302, { location })
      }),
      { status: "unconfirmed", detail: "redirect destination refused" },
    )
    assert.equal(requests, 1)
  }
  assert.deepEqual(await probeSourceLink(url, () => reply(302)), {
    status: "unconfirmed",
    detail: "redirect has no location",
  })
  assert.deepEqual(await probeSourceLink(url, () => reply(302, { location: "/docs#again" })), {
    status: "unconfirmed",
    detail: "redirect loop",
  })
  let requests = 0
  assert.deepEqual(await probeSourceLink(url, () => reply(302, { location: `/chain-${++requests}` })), {
    status: "unconfirmed",
    detail: "redirect limit reached",
  })
  assert.equal(requests, 5)
})
