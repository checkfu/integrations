import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtemp, mkdir, readFile, readdir, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { parse } from "yaml"

const script = fileURLToPath(new URL("../scripts/new.mjs", import.meta.url))

test("a service draft is created once under the catalog directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "integration-service-draft-"))
  try {
    const services = join(root, "catalog", "services")
    await mkdir(services, { recursive: true })
    const run = (...args) =>
      spawnSync(process.execPath, [script, "service", ...args], { cwd: root, encoding: "utf8" })

    const created = run("fixture-service")
    assert.equal(created.status, 0, created.stderr)
    const path = join(services, "fixture-service.yaml")
    const original = await readFile(path, "utf8")
    const definition = parse(original)
    assert.equal(definition.format, 1)
    assert.equal(definition.id, "fixture-service")
    assert.deepEqual(definition.reference.sources.api.from, [])
    assert.deepEqual(definition.reference.surfaces.events.examples, [])

    for (const id of ["fixture-service", "../outside", "/tmp/outside", "spaces here", "123"]) {
      assert.equal(run(id).status, 1, id)
    }
    assert.equal(await readFile(path, "utf8"), original)
    assert.deepEqual(await readdir(services), ["fixture-service.yaml"])
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
