import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { readdir, readFile, readlink, rm } from "node:fs/promises"
import { join, relative } from "node:path"
import { test } from "node:test"
import { stringify } from "yaml"
import { projectReference } from "../scripts/reference-import.mjs"
import { previewReferenceUpdate, renderReferencePreviewText } from "../scripts/reference-preview.mjs"
import { inputRecord, provider, service, withReferenceFixture, writeFiles } from "./fixtures/reference-import/fixture.mjs"

const earlier = "a".repeat(40)
const revision = "b".repeat(40)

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
  next.input.surfaces.mcp["private field/key"] = sentinel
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
  const sentinel = "fixture-private-value"
  const inputs = example(sentinel)
  inputs.reserved = [{ folder: "triggers", file: "schedule.yaml" }]
  inputs.upstream.push(inputRecord(service("schedule"), revision))
  const before = structuredClone(inputs)
  const report = previewReferenceUpdate(inputs, { revision })
  assert.deepEqual(report, previewReferenceUpdate({ ...inputs, upstream: [...inputs.upstream].reverse() }, { revision }))
  assert.deepEqual(inputs, before)
  assert.throws(() => previewReferenceUpdate(inputs, { revision: earlier }), /match the reviewed revision/u)
  assert.deepEqual(report.changes.map(({ id, action }) => [id, action]), [["added", "add"], ["example", "update"]])
  const fields = report.changes[1].fields
  assert.ok(fields.capabilities.includes("reference.surfaces.mcp.[field]"))
  assert.deepEqual(fields.endpoints, ["reference.surfaces.mcp.url"])
  assert.deepEqual(fields["credential-schema"], [
    "reference.credentials.secret.fields.0.label", "reference.surfaces.mcp.accepts.0.send",
  ])
  assert.deepEqual(report.conflicts.map(({ id, code }) => [id, code]), [
    ["collision", "local-id-collision"], ["removed", "removed-reference"], ["schedule", "local-id-collision"], ["unresolved", "previous-name-unavailable"],
  ])
  assert.deepEqual(report.conflicts.find(({ id }) => id === "schedule"), {
    folder: "services", id: "schedule", code: "local-id-collision", existingFolder: "triggers",
  })
  assert.deepEqual(report.notices, [{ folder: "services", id: "example", code: "local-name-preserved" }])
  assert.equal(Object.hasOwn(report, "sourceAge"), false)
  const serialized = JSON.stringify(report) + renderReferencePreviewText(report)
  for (const value of [sentinel, "https://example.com/new-endpoint", "Local name", "private field/key", "contents"]) {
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

const checked = id => `catalog/checked/${id}.yaml`
const providerFile = "catalog/providers/model.yaml"
const failureDiagnostic = "Preview failed. Check the arguments, catalog structure, and available Git objects.\n"
const warningValue = "fixture-private-warning-value"
const warningField = `notes: !unresolved ${warningValue}\n`

async function previewFixture(fixture, args, forbidden = []) {
  const { checkout, destination } = fixture
  const before = await Promise.all([hashes(checkout), hashes(destination)])
  const result = spawnSync(process.execPath, ["scripts/preview-reference.mjs", ...args], {
    cwd: destination, encoding: "utf8",
  })
  assert.ifError(result.error)
  assert.deepEqual(await Promise.all([hashes(checkout), hashes(destination)]), before)
  for (const value of forbidden) {
    assert.equal((result.stdout + result.stderr).includes(value), false, "preview printed a fixture value")
  }
  return result
}

async function quietPreview(fixture, revision) {
  const args = [fixture.checkout, revision]
  const json = await previewFixture(fixture, [...args, "--json"], [warningValue])
  assert.equal(json.status, 0)
  assert.equal(json.stderr, "")
  const report = JSON.parse(json.stdout)
  assert.equal(report.revision, revision)
  assert.deepEqual(report.conflicts, [])

  const plain = await previewFixture(fixture, args, [warningValue])
  assert.equal(plain.status, 0)
  assert.equal(plain.stderr, "")
  assert.equal(plain.stdout, renderReferencePreviewText(report) + "\n")
  return report
}

test("the preview CLI omits parser warnings from upstream definitions", async () => {
  await withReferenceFixture(async fixture => {
    await writeFiles(fixture.checkout, {
      [checked("tracked")]: stringify(service("tracked")) + warningField,
      [providerFile]: provider("model"),
    })
    const report = await quietPreview(fixture, fixture.commit())
    assert.deepEqual(report.changes.map(({ id, action }) => [id, action]), [["model", "add"], ["tracked", "add"]])
  })
})

test("the preview CLI compares a warning-bearing local overlay without printing values", async () => {
  await withReferenceFixture(async fixture => {
    const { checkout, destination, commit, runImport } = fixture
    await writeFiles(checkout, { [checked("tracked")]: service("tracked"), [providerFile]: provider("model") })
    assert.equal(runImport(commit()).status, 0)
    const overlay = "catalog/services/tracked.yaml"
    const original = await readFile(join(destination, overlay), "utf8")
    await writeFiles(destination, { [overlay]: original + warningField })
    const updated = service("tracked")
    updated.surfaces.mcp.url = "https://example.com/new-mcp"
    await writeFiles(checkout, { [checked("tracked")]: updated })

    const report = await quietPreview(fixture, commit())
    const change = report.changes.find(({ id }) => id === "tracked")
    assert.equal(change?.action, "update")
    assert.deepEqual(change.fields.endpoints, ["reference.surfaces.mcp.url"])
    assert.deepEqual(change.fields.other, [])
  })
})

test("the preview CLI omits parser warnings from reserved trigger definitions", async () => {
  await withReferenceFixture(async fixture => {
    const { checkout, destination, commit, runImport } = fixture
    await writeFiles(checkout, { [checked("tracked")]: service("tracked"), [providerFile]: provider("model") })
    const revision = commit()
    assert.equal(runImport(revision).status, 0)
    await writeFiles(destination, {
      "catalog/triggers/schedule.yaml": stringify({ format: 1, id: "schedule", name: "Schedule" }) + warningField,
    })
    const report = await quietPreview(fixture, revision)
    assert.deepEqual(report.changes, [])
  })
})

test("the preview CLI omits parser warnings when looking up a previous name", async () => {
  await withReferenceFixture(async fixture => {
    const { checkout, commit, runImport } = fixture
    await writeFiles(checkout, {
      [checked("tracked")]: stringify(service("tracked", "Original name")) + warningField,
      [providerFile]: provider("model"),
    })
    assert.equal(runImport(commit()).status, 0)
    await writeFiles(checkout, { [checked("tracked")]: service("tracked", "Updated name") })
    const report = await quietPreview(fixture, commit())
    const change = report.changes.find(({ id }) => id === "tracked")
    assert.equal(change?.action, "update")
    assert.deepEqual(change.fields.other, ["name"])
    assert.deepEqual(report.notices, [])
  })
})

test("the preview CLI reports a no-op, then deterministic changes in text and JSON without writes", async () => {
  await withReferenceFixture(async fixture => {
    const { checkout, commit, runImport } = fixture
    await writeFiles(checkout, { [checked("tracked")]: service("tracked"), [providerFile]: provider("model") })
    const first = commit()
    assert.equal(runImport(first).status, 0)
    const noop = await previewFixture(fixture, [checkout, first, "--json"])
    assert.equal(noop.status, 0, noop.stderr)
    assert.deepEqual(JSON.parse(noop.stdout), { revision: first, changes: [], conflicts: [], notices: [] })
    const noopText = await previewFixture(fixture, [checkout, first])
    assert.match(noopText.stdout, /0 changes, 0 conflicts, 0 notices/u)

    const updated = service("tracked", "Private test label")
    updated.surfaces.mcp.url = "https://example.com/private-test-endpoint"
    await writeFiles(checkout, { [checked("tracked")]: updated, [checked("added")]: service("added") })
    const next = commit()
    const args = [checkout, next, "--as-of", "2026-12-01", "--max-age-days", "1"]
    const forbidden = [updated.name, updated.surfaces.mcp.url]
    const json = await previewFixture(fixture, [...args, "--json"], forbidden)
    assert.equal(json.status, 0, json.stderr)
    assert.equal(json.stderr, "")
    const report = JSON.parse(json.stdout)
    assert.deepEqual(report.changes.map(({ id, action }) => [id, action]), [["model", "update"], ["added", "add"], ["tracked", "update"]])
    assert.deepEqual(report.changes[2].fields.endpoints, ["reference.surfaces.mcp.url"])
    assert.ok(report.sourceAge.sources.every(source => source.ageDays === 1 && source.status === "recent"))
    assert.equal((await previewFixture(fixture, [...args, "--json"], forbidden)).stdout, json.stdout)
    const displayed = await previewFixture(fixture, args, forbidden)
    assert.equal(displayed.status, 0, displayed.stderr)
    assert.match(displayed.stdout, /update services\/tracked\n  endpoints: reference\.surfaces\.mcp\.url/u)
    assert.match(displayed.stdout, /Source review age as of 2026-12-01 with a 1-day threshold/u)
  })
})

test("the preview CLI emits reviewable removals, trigger collisions and name provenance", async () => {
  await withReferenceFixture(async fixture => {
    const { checkout, destination, commit, runImport } = fixture
    await writeFiles(checkout, {
      [checked("override")]: service("override", "Old source label"),
      [checked("unresolved")]: service("unresolved", "Old label without history"),
      [checked("removed")]: service("removed"),
      [providerFile]: provider("model"),
    })
    assert.equal(runImport(commit()).status, 0)
    const override = "catalog/services/override.yaml"
    const unresolved = "catalog/services/unresolved.yaml"
    const privateLabel = "Retained fixture label"
    await writeFiles(destination, {
      [override]: (await readFile(join(destination, override), "utf8")).replace("Old source label", privateLabel),
      [unresolved]: (await readFile(join(destination, unresolved), "utf8")).replace(/(revision: )[a-f0-9]{40}/u, `$1${earlier}`),
      "catalog/triggers/schedule.yaml": { format: 1, id: "schedule", name: "Schedule fixture" },
    })
    await rm(join(checkout, checked("removed")))
    await writeFiles(checkout, {
      [checked("override")]: service("override", "New source label"),
      [checked("unresolved")]: service("unresolved", "New label without history"),
      [checked("schedule")]: service("schedule"),
    })
    const next = commit()
    const json = await previewFixture(fixture, [checkout, next, "--json"], [privateLabel])
    assert.equal(json.status, 2, json.stderr)
    assert.equal(json.stderr, "")
    const report = JSON.parse(json.stdout)
    assert.deepEqual(report.conflicts, [
      { folder: "services", id: "removed", code: "removed-reference", runtime: false },
      { folder: "services", id: "schedule", code: "local-id-collision", existingFolder: "triggers" },
      { folder: "services", id: "unresolved", code: "previous-name-unavailable" },
    ])
    assert.deepEqual(report.notices, [{ folder: "services", id: "override", code: "local-name-preserved" }])
    const displayed = await previewFixture(fixture, [checkout, next], [privateLabel])
    assert.equal(displayed.status, 2, displayed.stderr)
    assert.match(displayed.stdout, /services\/schedule local-id-collision \(existing in triggers\)/u)
    assert.match(displayed.stdout, /services\/override local-name-preserved/u)
    assert.equal((await previewFixture(fixture, [checkout, next, "--json"])).stdout, json.stdout)
  })
})

test("the preview CLI hides parser and Git details when a comparison fails", async () => {
  await withReferenceFixture(async fixture => {
    const { checkout, commit } = fixture
    const sentinel = "fixture-private-diagnostic"
    await writeFiles(checkout, { [checked("tracked")]: service("tracked"), [providerFile]: provider("model") })
    const good = commit()
    await writeFiles(checkout, { [checked("tracked")]: `invalid: [${sentinel}\n` })
    const invalid = commit()
    for (const args of [
      [], [checkout], [checkout, "bad-sha"], [checkout, earlier], [checkout, good, `--${sentinel}`],
      [checkout, good, "--apply"], [checkout, good, "--as-of", "2026-12-01"],
      [checkout, good, "--as-of", "2026-02-30", "--max-age-days", "1"],
      [checkout, good, "--as-of", "2026-12-01", "--max-age-days", "-1"],
      [checkout, good, "--as-of", "2026-12-01", "--max-age-days", ""],
      [join(checkout, sentinel), good], [checkout, invalid],
    ]) {
      const result = await previewFixture(fixture, [...args, "--json"], [sentinel])
      assert.equal(result.status, 1)
      assert.equal(result.stdout, "")
      assert.equal(result.stderr, failureDiagnostic)
    }
  })
})

for (const [invalidDocument, invalidSuffix] of [
  ["syntax errors", "invalid: [\n"],
  ["multiple documents", "---\nname: Second document\n"],
]) {
  test(`the preview CLI rejects ${invalidDocument} without printing parser warnings`, async () => {
    await withReferenceFixture(async fixture => {
      const { checkout, commit } = fixture
      await writeFiles(checkout, {
        [checked("tracked")]: stringify(service("tracked")) + warningField + invalidSuffix,
        [providerFile]: provider("model"),
      })
      const revision = commit()
      for (const flags of [[], ["--json"]]) {
        const result = await previewFixture(fixture, [checkout, revision, ...flags], [warningValue])
        assert.equal(result.status, 1)
        assert.equal(result.stdout, "")
        assert.equal(result.stderr, failureDiagnostic)
      }
    })
  })
}

