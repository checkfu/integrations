import { writeFile } from "node:fs/promises"
import { planReferenceUpdate, readReferenceInputs } from "./reference-import.mjs"

const checkout = process.argv[2]
const revision = process.argv[3] ?? "0621be370cd4d86c32c310390df03f5a64b1a105"
if (!checkout || !/^[a-f0-9]{40}$/u.test(revision)) {
  throw new Error("Usage: bun run import:reference <reference checkout> [full commit SHA]")
}

const catalog = new URL("../catalog/", import.meta.url)
const { changes, conflicts, notices } = planReferenceUpdate(await readReferenceInputs({
  checkout, revision, catalog,
}))

if (conflicts.length > 0) {
  for (const { folder, file, code, runtime } of conflicts) {
    console.error(`catalog/${folder}/${file} ${code}${runtime ? " (runtime overlay)" : ""}`)
  }
  console.error("Resolve the reference conflicts in a reviewed catalog change before rerunning the import.")
  process.exitCode = 1
} else {
  await Promise.all(changes.map(({ folder, file, contents }) =>
    writeFile(new URL(`${folder}/${file}`, catalog), contents)))
  console.log(`Imported ${changes.length} changed definitions from ${revision}. Preserved ${notices.length} local names.`)
}
