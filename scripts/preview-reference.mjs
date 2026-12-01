import { parseArgs } from "node:util"
import { readReferenceInputs } from "./reference-import.mjs"
import { previewReferenceUpdate, renderReferencePreviewText } from "./reference-preview.mjs"

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      json: { type: "boolean" },
      "as-of": { type: "string" },
      "max-age-days": { type: "string" },
    },
  })
  const [checkout, revision] = positionals
  if (positionals.length !== 2 || !checkout || !/^[a-f0-9]{40}$/u.test(revision)) {
    throw new Error("Expected a reference checkout and full commit SHA")
  }

  const asOf = values["as-of"]
  const threshold = values["max-age-days"]
  let age
  if (asOf !== undefined || threshold !== undefined) {
    if (asOf === undefined || threshold === undefined || threshold.trim() === "") {
      throw new Error("Both review-age options are required")
    }
    age = { asOf, maxAgeDays: Number(threshold) }
  }

  const catalog = new URL("../catalog/", import.meta.url)
  const inputs = await readReferenceInputs({ checkout, revision, catalog, offline: true })
  const report = previewReferenceUpdate(inputs, { revision, age })
  console.log(values.json ? JSON.stringify(report, null, 2) : renderReferencePreviewText(report))
  process.exitCode = report.conflicts.length === 0 ? 0 : 2
} catch {
  // Git and YAML errors can include input values.
  console.error("Preview failed. Check the arguments, catalog structure, and available Git objects.")
  process.exitCode = 1
}
