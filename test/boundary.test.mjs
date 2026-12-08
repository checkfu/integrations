import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { fileURLToPath } from "node:url"
import { sep } from "node:path"
import { readDefinition, validateReference } from "../scripts/catalog-yaml.mjs"

const root = new URL("../", import.meta.url)
const read = path => readFileSync(new URL(path, root), "utf8")

test("the distribution cannot open a connection or send a request", () => {
  const built = new URL("dist/", root)
  const generated = fileURLToPath(new URL("generated/", built))
  // The browser class name is also the vendor's literal header value. Ignore
  // only the complete data properties produced by the catalog generator.
  const requestedWithMetadata =
    /^ *?(?:readonly )?(?:"X-Requested-With": "XMLHttpRequest"|(?:"quote"|quote): "X-Requested-With: XMLHttpRequest")[,;]? *$/gmu
  for (const path of readdirSync(built, { recursive: true, withFileTypes: true })) {
    if (!path.isFile()) continue
    const contents = readFileSync(`${path.parentPath}/${path.name}`, "utf8")
    const emittedMetadata = (path.parentPath + sep).startsWith(generated)
    const code = emittedMetadata ? contents.replace(requestedWithMetadata, "") : contents
    assert.ok(!/\b(?:fetch\s*\(|XMLHttpRequest\b|WebSocket\b)/u.test(code), path.name)
  }
})

for (const folder of ["providers", "services"]) {
  test(`catalog/${folder} holds vendor facts`, () => {
    for (const file of readdirSync(new URL(`catalog/${folder}/`, root))) {
      if (!file.endsWith(".yaml")) continue
      const source = read(`catalog/${folder}/${file}`)
      assert.ok(!/checkfu/iu.test(source), file)
      const definition = readDefinition(file, source)
      validateReference(definition.reference, folder)
    }
  })
}

test("the source age report shows old vendor pages oldest first", () => {
  const report = execFileSync(process.execPath, ["scripts/generate.mjs", "--stale", "0"], {
    cwd: root,
    encoding: "utf8",
  })
    .trim()
    .split("\n")
  assert.ok(report.length > 1)
  const days = report.map(line => {
    assert.match(line, /^\d{4}-\d{2}-\d{2} (?:services|providers)\/[\w-]+\.yaml [\w-]+ https:\/\//u)
    return line.slice(0, 10)
  })
  assert.deepEqual(days, days.toSorted())
})
