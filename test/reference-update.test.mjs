import assert from "node:assert/strict"
import { rm } from "node:fs/promises"
import { join } from "node:path"
import { test } from "node:test"
import { parse, stringify } from "yaml"
import { planReferenceUpdate, projectReference } from "../scripts/reference-import.mjs"
import {
  inputRecord, provider, service, snapshot, withReferenceFixture, writeFiles,
} from "./fixtures/reference-import/fixture.mjs"

const revision = "b".repeat(40)
const managed = (record, overlay = {}) => ({
  folder: record.folder,
  file: record.file,
  source: stringify({
    format: 1, id: record.input.id, name: record.input.name, ...overlay,
    reference: projectReference(record.input, record),
  }, { lineWidth: 100 }),
})
const change = (id, name) => inputRecord(service(id, name), revision)

test("plans sorted additions and metadata updates, skips identical files, and does not mutate inputs", () => {
  const unchanged = inputRecord(service("unchanged"))
  const before = inputRecord(service("updated"))
  const update = change("updated")
  update.input.surfaces.mcp.url = "https://example.com/mcp/v2"
  const inputs = {
    upstream: [unchanged, update, change("added")],
    current: [managed(unchanged), managed(before)],
    previous: [],
  }
  const original = structuredClone(inputs)
  const { changes, conflicts, notices } = planReferenceUpdate(inputs)
  assert.deepEqual(changes.map(({ folder, file, action }) => [folder, file, action]), [
    ["services", "added.yaml", "add"], ["services", "updated.yaml", "update"],
  ])
  assert.equal(parse(changes[1].contents).reference.surfaces.mcp.url, update.input.surfaces.mcp.url)
  assert.deepEqual(conflicts, [])
  assert.deepEqual(notices, [])
  assert.deepEqual(inputs, original)
})

test("rejects duplicate paths and IDs before planning", () => {
  const duplicate = inputRecord(service("one"))
  const providerCollision = inputRecord(provider("one"), revision, "providers")
  for (const upstream of [[duplicate, duplicate], [duplicate, providerCollision]]) {
    assert.throws(() => planReferenceUpdate({ upstream, current: [], previous: [] }), /Duplicate upstream/u)
  }
  assert.throws(() => planReferenceUpdate({
    upstream: [], current: [managed(duplicate), managed(duplicate)], previous: [],
  }), /Duplicate local/u)
})

test("reserves every built-in trigger ID across the managed catalog folders", () => {
  const triggerIds = ["webhook", "schedule", "fixture-trigger"]
  const reserved = triggerIds.map(id => ({ folder: "triggers", file: `${id}.yaml` }))
  for (const [folder, definition] of [["providers", provider], ["services", service]]) {
    for (const id of triggerIds) {
      const collision = inputRecord(definition(id), revision, folder)
      const inputs = {
        upstream: [collision, change("independent")],
        current: id === "fixture-trigger" ? [managed(collision)] : [],
        previous: [],
        reserved,
      }
      const before = structuredClone(inputs)
      const plan = planReferenceUpdate(inputs)
      assert.deepEqual(plan.conflicts, [{
        code: "local-id-collision", folder, file: collision.file, existingFolder: "triggers",
      }])
      assert.deepEqual(plan.changes.map(({ file }) => file), ["independent.yaml"])
      assert.deepEqual(inputs, before)
    }
  }
})

test("rejects invalid and duplicate trigger reservations", () => {
  const trigger = { folder: "triggers", file: "fixture-trigger.yaml" }
  const plan = reserved => planReferenceUpdate({ upstream: [], current: [], previous: [], reserved })
  assert.throws(() => plan([trigger, trigger]), /Duplicate reserved catalog id/u)
  assert.throws(() => plan([{ ...trigger, folder: "services" }]), /Invalid reserved catalog record/u)
  assert.throws(() => plan([{ ...trigger, file: "../fixture-trigger.yaml" }]), /Invalid reserved catalog record/u)
})

test("reports removals, possible renames, and local ID collisions", () => {
  const old = inputRecord(service("old", "Same name"))
  const collision = inputRecord(service("collision"))
  const localOnly = { folder: "services", file: collision.file, source: stringify(collision.input) }
  const independent = inputRecord(service("independent"))
  const current = [
    localOnly,
    { folder: independent.folder, file: independent.file, source: stringify(independent.input) },
    managed(old, { surfaces: { mcp: { url: "https://local.example.com/mcp" } } }),
    managed(inputRecord(provider("gone"), revision, "providers")),
  ]
  const plan = planReferenceUpdate({ upstream: [change("replacement", "Same name"), collision], current, previous: [] })
  assert.deepEqual(plan.conflicts, [
    { code: "removed-reference", folder: "providers", file: "gone.yaml", runtime: false },
    { code: "local-id-collision", folder: "services", file: "collision.yaml", existingFolder: "services" },
    { code: "removed-reference", folder: "services", file: "old.yaml", runtime: true },
  ])
  assert.deepEqual(plan.changes.map(({ action, file }) => [action, file]), [["add", "replacement.yaml"]])
})

test("uses previous names to follow the source or preserve an override", () => {
  const before = inputRecord(service("renamed", "Old upstream"))
  const next = change("renamed", "New upstream")
  const update = current => planReferenceUpdate({ upstream: [next], current: [current], previous: [before] })
  assert.equal(parse(update(managed(before)).changes[0].contents).name, "New upstream")
  const override = update(managed(before, { name: "Local name" }))
  assert.equal(parse(override.changes[0].contents).name, "Local name")
  assert.deepEqual(override.notices, [{ code: "local-name-preserved", folder: "services", file: "renamed.yaml" }])
  const unavailable = planReferenceUpdate({ upstream: [next], current: [managed(before)], previous: [] })
  assert.deepEqual(unavailable.changes, [])
  assert.deepEqual(unavailable.conflicts, [{ code: "previous-name-unavailable", folder: "services", file: "renamed.yaml" }])
  const matching = planReferenceUpdate({ upstream: [next], current: [managed(before, { name: next.input.name })], previous: [] })
  assert.deepEqual(matching.conflicts, [])
})

const checkedPath = id => `catalog/checked/${id}.yaml`
const providerPath = "catalog/providers/model.yaml"
const localPath = id => `services/${id}.yaml`

test("the writing CLI follows upstream names, preserves local overlays and comments, and is byte-stable", async () => {
  await withReferenceFixture(async ({ checkout, destination, commit, runImport }) => {
    await writeFiles(checkout, {
      [checkedPath("tracked")]: service("tracked", "Original name"),
      [checkedPath("override")]: service("override", "Upstream label"),
      [providerPath]: provider("model"),
    })
    const first = runImport(commit())
    assert.equal(first.status, 0, first.stderr)
    const catalog = join(destination, "catalog")
    const initial = await snapshot(catalog)
    await writeFiles(catalog, {
      [localPath("tracked")]: initial[localPath("tracked")].replace(/^reference:/mu, [
        "# Runtime definition stays here.", "surfaces:", "  mcp:", "    url: https://runtime.example.com/mcp", "reference:",
      ].join("\n")),
      [localPath("override")]: initial[localPath("override")].replace("name: Upstream label", "name: Local label # Keep this label."),
      [localPath("independent")]: service("independent"),
    })
    await writeFiles(checkout, {
      [checkedPath("tracked")]: service("tracked", "Updated name"),
      [checkedPath("override")]: service("override", "Updated upstream"),
      [checkedPath("added")]: service("added"),
    })
    const next = commit()
    const imported = runImport(next)
    assert.equal(imported.status, 0, imported.stderr)
    assert.match(imported.stdout, /Preserved 1 local names/u)
    const output = await snapshot(catalog)
    const tracked = output[localPath("tracked")]
    assert.match(tracked, /^# Runtime definition stays here\.$/mu)
    assert.equal(parse(tracked).name, "Updated name")
    assert.equal(parse(tracked).surfaces.mcp.url, "https://runtime.example.com/mcp")
    assert.match(output[localPath("override")], /name: Local label # Keep this label\./u)
    assert.equal(parse(output[localPath("added")]).reference.revision, next)
    assert.equal(parse(output[localPath("independent")]).reference, undefined)
    const repeat = runImport(next)
    assert.equal(repeat.status, 0, repeat.stderr)
    assert.match(repeat.stdout, /Imported 0 changed definitions/u)
    assert.deepEqual(await snapshot(catalog), output)
  })
})

test("the writing CLI performs zero writes on removals, local collisions, and invalid later records", async () => {
  await withReferenceFixture(async ({ checkout, destination, commit, runImport }) => {
    await writeFiles(checkout, {
      [checkedPath("alpha")]: service("alpha"),
      [checkedPath("removed")]: service("removed"),
      [providerPath]: provider("model"),
    })
    assert.equal(runImport(commit()).status, 0)
    const catalog = join(destination, "catalog")
    await writeFiles(catalog, { [localPath("collision")]: service("collision") })
    const before = await snapshot(catalog)
    await rm(join(checkout, checkedPath("removed")))
    await writeFiles(checkout, {
      [checkedPath("alpha")]: service("alpha", "Changed"),
      [checkedPath("collision")]: service("collision"),
    })
    const conflict = runImport(commit())
    assert.notEqual(conflict.status, 0)
    assert.match(conflict.stderr, /services\/removed\.yaml removed-reference/u)
    assert.match(conflict.stderr, /services\/collision\.yaml local-id-collision/u)
    assert.deepEqual(await snapshot(catalog), before)

    await rm(join(checkout, checkedPath("collision")))
    const malformed = service("z-last")
    malformed.surfaces.mcp.url = "http://example.com"
    await writeFiles(checkout, {
      [checkedPath("removed")]: service("removed"),
      [checkedPath("z-last")]: malformed,
    })
    const invalid = runImport(commit())
    assert.notEqual(invalid.status, 0)
    assert.match(invalid.stderr, /services\/z-last\.yaml: reference\.surfaces\.mcp\.url/u)
    assert.deepEqual(await snapshot(catalog), before)
  })
})

for (const id of ["webhook", "schedule", "fixture-trigger"]) {
  for (const [folder, sourceFolder, definition] of [
    ["providers", "providers", provider], ["services", "checked", service],
  ]) {
    test(`the writing CLI refuses all writes when ${folder} would collide with ${id}`, async () => {
      await withReferenceFixture(async ({ checkout, destination, commit, runImport }) => {
        await writeFiles(checkout, {
          [checkedPath("tracked")]: service("tracked"),
          [providerPath]: provider("model"),
        })
        assert.equal(runImport(commit()).status, 0)
        const catalog = join(destination, "catalog")
        const trigger = `triggers/${id}.yaml`
        await writeFiles(catalog, { [trigger]: { format: 1, id, name: "Trigger fixture" } })
        const before = await snapshot(catalog)
        await writeFiles(checkout, {
          [`catalog/${sourceFolder}/${id}.yaml`]: definition(id),
          [checkedPath("tracked")]: service("tracked", "Changed name"),
          [checkedPath("added")]: service("added"),
        })
        const result = runImport(commit())
        assert.equal(result.status, 1, result.stderr)
        assert.ok(result.stderr.includes(`${folder}/${id}.yaml local-id-collision`))
        assert.deepEqual(await snapshot(catalog), before)
        assert.ok(Object.hasOwn(before, trigger))
        assert.equal(Object.hasOwn(before, localPath("added")), false)
      })
    })
  }
}

test("invalid trigger YAML prevents all import writes", async () => {
  await withReferenceFixture(async ({ checkout, destination, commit, runImport }) => {
    await writeFiles(checkout, {
      [checkedPath("added")]: service("added"),
      [providerPath]: provider("model"),
    })
    const catalog = join(destination, "catalog")
    await writeFiles(catalog, { "triggers/webhook.yaml": { format: 1, id: "wrong-id", name: "Broken" } })
    const before = await snapshot(catalog)
    const result = runImport(commit())
    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stderr, /triggers\/webhook\.yaml: expected a valid YAML definition/u)
    assert.deepEqual(await snapshot(catalog), before)
  })
})
