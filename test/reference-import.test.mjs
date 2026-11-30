import assert from "node:assert/strict"
import { join } from "node:path"
import { test } from "node:test"
import { parse } from "yaml"
import { validateReference } from "../scripts/catalog-yaml.mjs"
import { projectReference } from "../scripts/reference-import.mjs"
import {
  inputRecord, provider, service, snapshot, withReferenceFixture, writeFiles,
} from "./fixtures/reference-import/fixture.mjs"

function regionalService() {
  const input = service("regional", "Regional service")
  input.settings = [
    { id: "region", label: "Region", choices: [
      { value: "us", label: "United States", hosts: { mcp: "us.example.com" } },
      { value: "eu", label: "Europe", hosts: { mcp: "eu.example.com" } },
    ] },
    { id: "tenant_host", label: "Tenant host", host: { suffixes: ["example.com"] } },
    { id: "account_id", label: "Account ID", pattern: "^[0-9]+$" },
  ]
  input.surfaces.mcp.url = "https://{region.mcp}/mcp"
  input.surfaces.events = { setup: ["See the gap on events."], subscribe: { url: "{events_url}" }, verify: { type: "token", header: "x-token" } }
  input.surfaces.channel = {
    messages: [],
    reply: { request: "POST /{settings.account_id}/{address.thread}", body: { sender: "{body.sender}", route: "{header.host}" } },
  }
  input.gaps = [
    { surface: "events", needs: "events.handshake_computed_response", detail: "Challenge response is host-owned." },
    { surface: "settings", needs: "settings.path_selection", detail: "Select the tenant path." },
    { surface: "api", needs: "api.bulk", detail: "A separate feature." },
  ]
  return input
}

test("projects settings and related caveats with pinned origin and no mutation", () => {
  const input = regionalService()
  const before = structuredClone(input)
  const origin = inputRecord(input)
  const projected = projectReference(input, origin)
  assert.equal(projected.revision, origin.revision)
  assert.equal(projected.path, origin.path)
  assert.equal(projected.settings.length, 3)
  assert.deepEqual(projected.settings, before.settings)
  assert.deepEqual(projected.gaps, before.gaps.slice(0, 2))
  assert.deepEqual(projected.sources, { api: { read: "2026-11-30", from: ["https://docs.example.com"] } })
  assert.deepEqual(input, before)
  assert.deepEqual(projectReference(input, origin), projected)
  const plain = projectReference(service("plain"), inputRecord(service("plain")))
  assert.equal(Object.hasOwn(plain, "settings"), false)
  assert.equal(Object.hasOwn(plain, "gaps"), false)
  const model = provider("model")
  assert.deepEqual(projectReference(model, inputRecord(model, origin.revision, "providers")).settings, model.settings)
})

test("only explicit settings references must resolve to a declared field", () => {
  const input = regionalService()
  const record = inputRecord(input)
  const reference = projectReference(input, record)
  validateReference(reference, record.folder, record.file)
  reference.surfaces.channel.reply.request += "/{settings.missing}"
  assert.throws(() => validateReference(reference, record.folder, record.file),
    /reference\.surfaces\.channel\.reply\.request: refers to an undeclared setting/u)
})

test("the CLI preserves the runtime overlay and emits deterministic YAML", async () => {
  await withReferenceFixture(async ({ checkout, destination, commit, runImport }) => {
    const upstream = regionalService()
    await writeFiles(checkout, {
      "catalog/checked/regional.yaml": upstream,
      "catalog/providers/model.yaml": provider("model"),
    })
    const revision = commit()
    const first = runImport(revision)
    assert.equal(first.status, 0, first.stderr)
    const catalog = join(destination, "catalog")
    const initial = (await snapshot(catalog))["services/regional.yaml"]
    await writeFiles(catalog, {
      "services/regional.yaml": initial.replace(/^reference:/mu, [
        "# Keep the runtime endpoint.", "surfaces:", "  mcp:", "    url: https://runtime.example.com/mcp", "reference:",
      ].join("\n")),
    })
    assert.equal(runImport(revision).status, 0)
    const contents = await snapshot(catalog)
    const yaml = contents["services/regional.yaml"]
    assert.match(yaml, /^# Keep the runtime endpoint\.$/mu)
    const { surfaces, reference } = parse(yaml)
    assert.deepEqual(surfaces, { mcp: { url: "https://runtime.example.com/mcp" } })
    assert.deepEqual(reference.settings, upstream.settings)
    assert.equal(reference.revision, revision)
    assert.equal(runImport(revision).status, 0)
    assert.deepEqual(await snapshot(catalog), contents)
  })
})
