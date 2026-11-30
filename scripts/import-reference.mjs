import { execFileSync } from "node:child_process"
import { readFile, writeFile } from "node:fs/promises"
import { Document, parseDocument } from "yaml"
import { readDefinition, validateReference } from "./catalog-yaml.mjs"

const checkout = process.argv[2]
const revision = process.argv[3] ?? "0621be370cd4d86c32c310390df03f5a64b1a105"
if (!checkout || !/^[a-f0-9]{40}$/u.test(revision)) {
  throw new Error("Usage: bun run import:reference <reference checkout> [full commit SHA]")
}

const git = (...args) => execFileSync("git", ["-C", checkout, ...args], { encoding: "utf8" })
const tree = git("ls-tree", "-r", "--name-only", revision, "catalog/checked", "catalog/providers")
const files = tree.trim().split("\n").sort()

for (const sourceFolder of ["checked", "providers"]) {
  if (!files.some(path => path.startsWith(`catalog/${sourceFolder}/`) && path.endsWith(".yaml"))) {
    throw new Error(`No reference YAML found in catalog/${sourceFolder} at ${revision}`)
  }
}

const imports = []
for (const path of files) {
  const [, sourceFolder, file] = path.split("/")
  if (!path.endsWith(".yaml") || file === undefined) continue
  const input = readDefinition(file, git("show", `${revision}:${path}`))
  const folder = sourceFolder === "checked" ? "services" : "providers"
  const sources = Object.fromEntries(
    Object.entries(input.sources).map(([key, { read, from }]) => [key, { read, from }]),
  )
  const publicDefinition = folder === "services"
    ? { categories: input.categories, surfaces: input.surfaces }
    : { kind: input.kind, speaks: input.speaks, models: input.models }
  const reference = {
    revision,
    path,
    domain: input.domain,
    ...publicDefinition,
    credentials: input.credentials,
    sources,
  }
  validateReference(reference, folder, file)

  const target = new URL(`../catalog/${folder}/${file}`, import.meta.url)
  const current = await readFile(target, "utf8").catch(error => {
    if (error.code === "ENOENT") return null
    throw error
  })
  const document = current === null
    ? new Document({ format: 1, id: input.id, name: input.name })
    : parseDocument(current)
  if (current !== null) readDefinition(file, current)
  document.set("reference", reference)
  imports.push([target, document.toString({ lineWidth: 100 })])
}

await Promise.all(imports.map(([target, contents]) => writeFile(target, contents)))
console.log(`Imported ${imports.length} definitions from ${revision}`)
