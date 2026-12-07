import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import { readDefinition, validateReference } from "./catalog-yaml.mjs"

const [flag, days, ...extra] = process.argv.slice(2)
const check = flag === "--check"
const stale = flag === "--stale"
if (stale && (!/^\d+$/u.test(days ?? "") || !Number.isSafeInteger(Number(days)) || extra.length > 0)) {
  throw new Error("Usage: bun run generate --stale <days>")
}
const source = new URL("../catalog/", import.meta.url)
const output = new URL("../src/generated/", import.meta.url)

async function readFolder(folder) {
  const directory = new URL(`${folder}/`, source)
  const files = (await readdir(directory)).filter(file => file.endsWith(".yaml")).sort()
  return Promise.all(
    files.map(async file => {
      const path = `catalog/${folder}/${file}`
      try {
        const document = readDefinition(file, await readFile(new URL(file, directory), "utf8"))
        const { format, id, ...definition } = document
        validateReference(definition.reference, folder, file)
        return [id, definition]
      } catch (error) {
        throw new Error(`${path}: ${error.message}`, { cause: error })
      }
    }),
  )

}

async function emit(exportName, contents) {
  const target = new URL(`${exportName}.ts`, output)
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

function render(entries, folder, exportName, typeName, project) {
  const projected = entries.map(([id, definition]) => [id, project(definition)])
  const data = JSON.stringify(Object.fromEntries(projected.filter(([, entry]) => entry !== null)), null, 2)
  return emit(exportName, [
    `// Generated from catalog/${folder}/ by bun run generate.`,
    `import type { ${typeName} } from "../${exportName}.js"`,
    "",
    `export const ${exportName} = ${data} as const satisfies Readonly<Record<string, ${typeName}>>`,
    "",
  ].join("\n"))
}

function runtimeProvider({ name, endpoints, auth, reference }) {
  if (endpoints === undefined) return null
  const routes = Object.entries(endpoints).map(([format, endpoint]) => {
    if (endpoint !== null) return [format, endpoint]
    const matches = reference?.speaks?.filter((route) => route.format === format) ?? []
    if (matches.length !== 1 || typeof matches[0].base_url !== "string") {
      throw new Error(`${name} must define one reference base URL for the ${format} endpoint`)
    }
    return [format, matches[0].base_url]
  })
  return { name, endpoints: Object.fromEntries(routes), auth }
}

function serviceCapabilities({ surfaces, reference }) {
  const upstream = reference?.surfaces
  const capabilities = []
  if (upstream?.api) capabilities.push({ kind: "connector", surface: "api" })
  if (surfaces?.mcp || upstream?.mcp) capabilities.push({ kind: "connector", surface: "mcp" })
  if (upstream?.cli) capabilities.push({ kind: "connector", surface: "cli" })
  if (surfaces?.webhook || upstream?.events) capabilities.push({ kind: "trigger", surface: "webhook" })
  if (surfaces?.channel || upstream?.channel) capabilities.push({ kind: "channel", surface: "channel" })
  return capabilities
}

function directoryEntry(id, { name, reference }, capabilities) {
  if (capabilities.length === 0) throw new Error(`No catalog capabilities for ${id}`)
  return {
    id,
    name,
    domain: reference?.domain,
    categories: reference?.categories,
    source: reference && `https://github.com/andyrewlee/integrations/blob/${reference.revision}/${reference.path}`,
    capabilities,
  }
}

function renderCatalog(providers, services, triggers) {
  const entries = [
    ...providers.map(([id, definition]) =>
      directoryEntry(id, definition, [{ kind: "provider", surface: "inference" }]),
    ),
    ...services.map(([id, definition]) => directoryEntry(id, definition, serviceCapabilities(definition))),
    ...triggers.map(([id, definition]) => {
      const surface = definition.kind === "schedule" ? "schedule" : "webhook"
      return directoryEntry(id, definition, [{ kind: "trigger", surface }])
    }),
  ].sort((left, right) => left.id.localeCompare(right.id, "en"))
  if (new Set(entries.map(entry => entry.id)).size !== entries.length) {
    throw new Error("Catalog IDs must be unique across services, providers, and built-in triggers")
  }
  return emit("catalog", [
    "// Generated from catalog/ by bun run generate.",
    'import type { CatalogEntry } from "../catalog.js"',
    "",
    `export const catalog: readonly CatalogEntry[] = ${JSON.stringify(entries, null, 2)}`,
    "",
  ].join("\n"))
}

function reportStaleSources(folders, maxAgeDays) {
  const cutoff = Date.now() - maxAgeDays * 86_400_000
  const stale = []
  for (const [folder, entries] of folders) {
    for (const [id, definition] of entries) {
      for (const [area, { read, from }] of Object.entries(definition.reference?.sources ?? {})) {
        if (Date.parse(read) >= cutoff) continue
        for (const url of from) stale.push(`${read} ${folder}/${id}.yaml ${area} ${url}`)
      }
    }
  }
  for (const source of stale.sort()) console.log(source)
}

const [providers, services, triggers] = await Promise.all(["providers", "services", "triggers"].map(readFolder))
if (stale) {
  reportStaleSources([["providers", providers], ["services", services], ["triggers", triggers]], Number(days))
} else {
  if (!check) await mkdir(output, { recursive: true })
  await Promise.all([
    render(providers, "providers", "providers", "ProviderDefinition", runtimeProvider),
    render(services, "services", "connectors", "ConnectorDefinition", ({ name, surfaces }) =>
      surfaces?.mcp === undefined ? null : { name, mcp: surfaces.mcp },
    ),
    render(services, "services", "channels", "ChannelDefinition", ({ name, surfaces }) =>
      surfaces?.channel === undefined ? null : { name, channel: surfaces.channel },
    ),
    render(triggers, "triggers", "triggers", "TriggerDefinition", definition =>
      definition.kind === "schedule" ? null : definition,
    ),
    render(services, "services", "webhooks", "WebhookDefinition", ({ name, surfaces }) =>
      surfaces?.webhook === undefined ? null : { name, ...surfaces.webhook },
    ),
    renderCatalog(providers, services, triggers),
  ])
}
