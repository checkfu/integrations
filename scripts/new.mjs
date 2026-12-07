import { writeFile } from "node:fs/promises"

const [kind, id, ...extras] = process.argv.slice(2)
if (kind !== "service" || !/^[a-z][a-z0-9-]*$/u.test(id ?? "") ||
    id.length > 80 || extras.length > 0) {
  console.error("Usage: bun run new service <lowercase-id>")
  process.exitCode = 1
} else {
  const path = `catalog/services/${id}.yaml`
  const draft = `format: 1
id: "${id}"
name: TODO
reference:
  domain: TODO
  categories: []
  credentials: {}
  surfaces:
    api:
      type: actions
    events:
      examples: []
  sources:
    api:
      read: YYYY-MM-DD
      from: []
  gaps: []
# Remove unused surfaces and add vendor sources before generating the catalog.
`
  try {
    await writeFile(path, draft, { encoding: "utf8", flag: "wx" })
    console.log(`Created ${path}. Fill in vendor facts and sources before generating the catalog.`)
  } catch (error) {
    if (error.code !== "EEXIST") throw error
    console.error(`${path} already exists.`)
    process.exitCode = 1
  }
}
