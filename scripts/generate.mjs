import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import { parse } from "yaml"

const check = process.argv.includes("--check")
const source = new URL("../catalog/", import.meta.url)
const output = new URL("../src/generated/", import.meta.url)

async function render(folder, exportName, typeName, project) {
  const directory = new URL(`${folder}/`, source)
  const files = (await readdir(directory)).filter(file => file.endsWith(".yaml")).sort()
  const entries = await Promise.all(
    files.map(async file => {
      const path = `catalog/${folder}/${file}`
      try {
        const document = parse(await readFile(new URL(file, directory), "utf8"))
        if (document === null || typeof document !== "object" || Array.isArray(document)) {
          throw new Error("Expected a YAML mapping")
        }
        const { format, id, ...definition } = document
        if (
          format !== 1 ||
          typeof id !== "string" ||
          !/^[a-z][a-z0-9-]*$/u.test(id) ||
          file !== `${id}.yaml`
        ) {
          throw new Error("Expected format 1 and an id matching the filename")
        }
        return [id, project(definition)]
      } catch (error) {
        throw new Error(`${path}: ${error.message}`, { cause: error })
      }
    }),
  )

  const target = new URL(`${exportName}.ts`, output)
  const data = JSON.stringify(Object.fromEntries(entries.filter(([, entry]) => entry !== null)), null, 2)
  const contents = [
    `// Generated from catalog/${folder}/ by bun run generate.`,
    `import type { ${typeName} } from "../${exportName}.ts"`,
    "",
    `export const ${exportName} = ${data} as const satisfies Readonly<Record<string, ${typeName}>>`,
    "",
  ].join("\n")

  if (check) {
    const current = await readFile(target, "utf8").catch(error => {
      if (error.code === "ENOENT") return null
      throw error
    })
    if (current !== contents) {
      throw new Error(`src/generated/${exportName}.ts is out of date. Run bun run generate.`)
    }
    return
  }
  await writeFile(target, contents)
}

if (!check) await mkdir(output, { recursive: true })
await render("providers", "providers", "ProviderDefinition", definition => definition)
await render("services", "connectors", "ConnectorDefinition", ({ name, surfaces }) =>
  surfaces.mcp === undefined ? null : { name, mcp: surfaces.mcp },
)
await render("services", "channels", "ChannelDefinition", ({ name, surfaces }) =>
  surfaces.channel === undefined ? null : { name, channel: surfaces.channel },
)
await render("triggers", "triggers", "TriggerDefinition", definition => definition)
await render("services", "webhooks", "WebhookDefinition", ({ name, surfaces }) =>
  surfaces.webhook === undefined ? null : { name, ...surfaces.webhook },
)
