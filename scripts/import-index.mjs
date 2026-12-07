import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import { isIP } from "node:net"
import { parseArgs } from "node:util"
import { connectors, fromRegistryEntry } from "@checkfu/integrations/connectors"

const official = "https://registry.modelcontextprotocol.io/v0.1/servers"
const officialMeta = "io.modelcontextprotocol.registry/official"
const today = new Date().toISOString().slice(0, 10)
const folder = new URL("../catalog/index/", import.meta.url)

export function addressKey(value) {
  if (value.includes("{") || value.includes("}")) return null
  const url = new URL(value)
  return url.host.toLowerCase() + url.pathname.toLowerCase().replace(/\/+$/u, "")
}

export function registryOwnsAddress(id, domain) {
  const namespace = id.split("/")[0].toLowerCase()
  if (namespace.startsWith("io.github.") || !namespace.includes(".") || isIP(domain)) return false
  const verified = namespace.split(".").reverse().join(".")
  return domain === verified || domain.endsWith("." + verified)
}

export function candidate(entry, found = today) {
  if (entry?._meta?.[officialMeta]?.status !== "active" ||
    entry._meta[officialMeta].isLatest !== true) return null
  const decoded = fromRegistryEntry(entry)
  if (decoded === null || !registryOwnsAddress(decoded.id, decoded.domain)) return null
  return {
    id: decoded.id,
    name: decoded.name,
    domain: decoded.domain,
    url: decoded.mcp.url,
    transport: decoded.mcp.transport,
    auth: decoded.mcp.auth,
    source: "official",
    source_id: decoded.id,
    found,
  }
}

async function lastImport(file) {
  const text = await readFile(file, "utf8").catch(error => {
    if (error.code === "ENOENT") return ""
    throw error
  })
  return new Map(text.split("\n").filter(Boolean).map(line => {
    const row = JSON.parse(line)
    return [addressKey(row.url), row]
  }))
}

async function importOfficial(pages, output) {
  await mkdir(folder, { recursive: true })
  const previous = await lastImport(output)
  const curated = new Set(Object.values(connectors).map(connector => addressKey(connector.mcp.url)).filter(Boolean))
  const rows = new Map()
  const endpoint = new URL(official)
  endpoint.searchParams.set("version", "latest")
  endpoint.searchParams.set("limit", "100")
  let cursor = null
  for (let page = 0; page < pages; page++) {
    if (cursor !== null) endpoint.searchParams.set("cursor", cursor)
    const response = await fetch(endpoint, {
      redirect: "error",
      signal: AbortSignal.timeout(25_000),
      headers: { "user-agent": "checkfu/integrations MCP index importer" },
    })
    if (!response.ok) throw new Error(`MCP Registry returned HTTP ${response.status}`)
    const body = await response.json()
    if (!Array.isArray(body.servers)) throw new Error("Unexpected MCP Registry response")
    for (const entry of body.servers) {
      const row = candidate(entry)
      if (row === null) continue
      const key = addressKey(row.url)
      if (curated.has(key) || rows.has(key)) continue
      const existing = previous.get(key)
      rows.set(key, existing === undefined ? row : { ...existing, ...row, found: existing.found })
    }
    const next = body.metadata?.nextCursor
    if (typeof next !== "string" || next === "") break
    if (next === cursor) throw new Error("MCP Registry returned the same cursor twice")
    cursor = next
    await new Promise(resolve => setTimeout(resolve, 125))
  }
  const sorted = [...rows.values()].sort((left, right) => left.id.localeCompare(right.id, "en"))
  const staging = new URL(output.href + ".next")
  await writeFile(staging, sorted.map(row => JSON.stringify(row)).join("\n") + "\n")
  await rename(staging, output)
  console.log(`Imported ${sorted.length} namespace-matched remote MCP candidates`)
}

if (import.meta.main) {
  const { positionals, values } = parseArgs({
    args: process.argv.slice(2), allowPositionals: true,
    options: { pages: { type: "string", default: "1000" } },
  })
  const pages = Number(values.pages)
  if (positionals.length !== 1 || positionals[0] !== "official" || !Number.isSafeInteger(pages) || pages < 1 || pages > 1500) {
    throw new Error("Usage: bun scripts/import-index.mjs official [--pages 1-1500]")
  }
  await importOfficial(pages, new URL("official-candidates.jsonl", folder))
}
