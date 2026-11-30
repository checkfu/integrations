import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { createHash, randomUUID } from "node:crypto"
import { readdir, readFile, readlink, rm } from "node:fs/promises"
import { join, relative } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { stringify } from "yaml"
import { projectReference } from "../../scripts/reference-import.mjs"
import { inputRecord, provider, service, withReferenceFixture, writeFiles } from "../../test/fixtures/reference-import/fixture.mjs"
import { previewReferenceUpdate } from "./prototype.mjs"

const earlier = "a".repeat(40)
const revision = "b".repeat(40)
const script = fileURLToPath(new URL("./prototype.mjs", import.meta.url))
const fixture = fileURLToPath(new URL("./fixtures/noop.json", import.meta.url))
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8" })

function local(record, name = record.input.name) {
  return {
    folder: record.folder,
    file: record.file,
    source: stringify({
      format: 1, id: record.input.id, name, reference: projectReference(record.input, record),
    }, { lineWidth: 100 }),
  }
}

function example(sentinel) {
  const old = inputRecord(service("example", "Previous name"), earlier)
  const next = inputRecord(service("example", "New upstream name"), revision)
  next.input.surfaces.mcp.url = "https://example.com/new-endpoint"
  next.input.surfaces.mcp.accepts[0].send = { header: "Authorization", value: sentinel }
  next.input.credentials.secret.fields[0].label = "New token label"
  const removed = inputRecord(service("removed"), earlier)
  const unresolved = inputRecord(service("unresolved", "Original"), earlier)
  const colliding = inputRecord(service("collision"), revision)
  return {
    upstream: [next, inputRecord(service("added"), revision), inputRecord(service("unresolved", "Renamed"), revision), colliding],
    current: [
      local(old, "Local name"), local(removed), local(unresolved),
      { folder: colliding.folder, file: colliding.file, source: stringify(colliding.input) },
    ],
    previous: [old],
  }
}

test("reports structural fields and every conflict without candidate values", () => {
  const sentinel = "fixture-value-" + randomUUID()
  const inputs = example(sentinel)
  const report = previewReferenceUpdate(inputs, { revision })
  assert.deepEqual(report.changes.map(({ id, action }) => [id, action]), [["added", "add"], ["example", "update"]])
  const fields = report.changes[1].fields
  assert.deepEqual(fields.endpoints, ["reference.surfaces.mcp.url"])
  assert.deepEqual(fields["credential-schema"], [
    "reference.credentials.secret.fields.0.label", "reference.surfaces.mcp.accepts.0.send",
  ])
  assert.deepEqual(report.conflicts.map(({ id, code }) => [id, code]), [
    ["collision", "local-id-collision"], ["removed", "removed-reference"], ["unresolved", "previous-name-unavailable"],
  ])
  assert.deepEqual(report.notices, [{ folder: "services", id: "example", code: "local-name-preserved" }])
  assert.equal(Object.hasOwn(report, "sourceAge"), false)
  const serialized = JSON.stringify(report)
  for (const value of [sentinel, "https://example.com/new-endpoint", "Local name", "contents"]) {
    assert.equal(serialized.includes(value), false)
  }
})

test("source review age uses validated whole UTC calendar dates and an explicit threshold", () => {
  const input = service("dates")
  const section = read => ({ read, from: ["https://docs.example.com"] })
  input.sources = {
    older: section("2024-02-28"), recent: section("2024-02-29"), future: section("2024-03-02"),
  }
  const inputs = { upstream: [inputRecord(input, revision)], current: [], previous: [] }
  const age = { asOf: "2024-03-01", maxAgeDays: 1 }
  const report = previewReferenceUpdate(inputs, { revision, age })
  assert.deepEqual(report.sourceAge.sources.map(({ section, ageDays, status }) => [section, ageDays, status]), [
    ["future", -1, "future-dated"], ["older", 2, "older-than-threshold"], ["recent", 1, "recent"],
  ])
  for (const invalid of [
    { ...age, asOf: "2023-02-29" }, { ...age, asOf: "2024-3-01" }, { ...age, asOf: undefined },
    { ...age, maxAgeDays: -1 }, { ...age, maxAgeDays: Infinity }, { ...age, maxAgeDays: undefined },
  ]) assert.throws(() => previewReferenceUpdate(inputs, { revision, age: invalid }), /UTC|threshold/u)
  input.sources.older.read = "2024-02-30"
  assert.throws(() => previewReferenceUpdate(inputs, { revision, age }), /valid UTC calendar date/u)
})

async function hashes(directory) {
  const entries = await readdir(directory, { recursive: true, withFileTypes: true })
  const files = await Promise.all(entries.map(async entry => {
    const path = join(entry.parentPath, entry.name)
    const name = relative(directory, path)
    if (entry.isSymbolicLink()) return [name, "link:" + await readlink(path)]
    if (entry.isFile()) return [name, createHash("sha256").update(await readFile(path)).digest("hex")]
    return [name, "directory"]
  }))
  return Object.fromEntries(files)
}

test("CLI fixture mode has deterministic safe output and explicit exit statuses", async () => {
  const noop = run("--fixture", fixture, "--json")
  assert.equal(noop.status, 0, noop.stderr)
  assert.deepEqual(JSON.parse(noop.stdout), { revision: earlier, changes: [], conflicts: [], notices: [] })
  assert.equal(run("--fixture", fixture, "--as-of", "2024-03-01", "--json").status, 1)
  assert.equal(run("--fixture", fixture, "--max-age-days", "1").status, 1)
  const dated = run("--fixture", fixture, "--as-of", "2024-03-01", "--max-age-days", "1", "--json")
  assert.equal(dated.status, 0, dated.stderr)
  assert.deepEqual(JSON.parse(dated.stdout).sourceAge, { asOf: "2024-03-01", maxAgeDays: 1, sources: [] })
  await withReferenceFixture(async ({ destination }) => {
    const sentinel = "fixture-value-" + randomUUID()
    await writeFiles(destination, { "input.json": JSON.stringify({ revision, ...example(sentinel) }) })
    const path = join(destination, "input.json")
    const json = run("--fixture", path, "--json")
    const text = run("--fixture", path)
    assert.equal(json.status, 2, json.stderr)
    assert.equal(text.status, 2, text.stderr)
    assert.ok(JSON.parse(json.stdout).conflicts.length > 0)
    assert.match(text.stdout, /services\/removed removed-reference/u)
    assert.equal(run("--fixture", path, "--json").stdout, json.stdout)
    for (const output of [json.stdout, json.stderr, text.stdout, text.stderr]) assert.equal(output.includes(sentinel), false)
    assert.equal(run("--fixture", join(destination, "missing.json")).status, 1)
    await writeFiles(destination, { "invalid.json": `invalid input ${sentinel}` })
    const invalid = run("--fixture", join(destination, "invalid.json"))
    assert.equal(invalid.status, 1)
    assert.equal((invalid.stdout + invalid.stderr).includes(sentinel), false)
  })
})

test("local mode leaves both repository trees byte-identical", async () => {
  await withReferenceFixture(async ({ checkout, destination, commit, runImport }) => {
    await writeFiles(checkout, {
      "catalog/checked/keep.yaml": service("keep"),
      "catalog/checked/removed.yaml": service("removed"),
      "catalog/providers/model.yaml": provider("model"),
    })
    const first = commit()
    assert.equal(runImport(first).status, 0)
    const args = ["--checkout", checkout, "--catalog", join(destination, "catalog"), "--json", "--revision"]
    const beforeDestination = await hashes(destination)
    const beforeCheckout = await hashes(checkout)
    const noop = run(...args, first)
    assert.equal(noop.status, 0, noop.stderr)
    assert.deepEqual(JSON.parse(noop.stdout).changes, [])
    assert.deepEqual(await hashes(destination), beforeDestination)
    assert.deepEqual(await hashes(checkout), beforeCheckout)

    await rm(join(checkout, "catalog/checked/removed.yaml"))
    const next = commit()
    const conflictCheckout = await hashes(checkout)
    const conflict = run(...args, next)
    assert.equal(conflict.status, 2, conflict.stderr)
    assert.deepEqual(JSON.parse(conflict.stdout).conflicts, [
      { folder: "services", id: "removed", code: "removed-reference", runtime: false },
    ])
    assert.deepEqual(await hashes(destination), beforeDestination)
    assert.deepEqual(await hashes(checkout), conflictCheckout)
  })
})

test("records the design decision", async () => {
  const data = JSON.parse(await readFile(new URL("./decision.json", import.meta.url), "utf8"))
  assert.ok(["propose-production-plan", "defer"].includes(data.outcome))
  assert.ok(data.reason.trim())
  assert.ok(Array.isArray(data.openQuestions) && data.openQuestions.every(question => typeof question === "string"))
})
