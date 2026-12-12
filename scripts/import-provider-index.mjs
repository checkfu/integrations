import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import { fromProviderEntry, providers } from "@checkfu/integrations/providers"
import { curatedProviders, importedRows, readRows, writeRows } from "./provider-index-records.mjs"

const feed = "https://models.dev/api.json"
const feedBytes = 64 * 1024 * 1024
const today = new Date().toISOString().slice(0, 10)
const folder = new URL("../catalog/index/", import.meta.url)

/** One index row for a feed entry, or null when the entry is not a fixed address in a known format. */
export function candidate(entry, found = today) {
	const decoded = fromProviderEntry(entry)
	if (decoded === null) {
		return null
	}
	const [[format, route]] = Object.entries(decoded.routes)
	const derived = `${decoded.id.toUpperCase().replaceAll("-", "_")}_API_KEY`
	return {
		id: decoded.id,
		name: decoded.name,
		domain: decoded.domain,
		base_url: route.base_url,
		format,
		header: format === "anthropic-messages" ? "x-api-key" : "Authorization",
		...(decoded.environment === derived ? {} : { environment: decoded.environment }),
		source: "models.dev",
		source_id: decoded.id,
		found,
		...(decoded.documentation === undefined ? {} : { documentation: decoded.documentation }),
	}
}

export async function curated() {
	const definitions = await Promise.all(
		Object.keys(providers).map(async (id) => {
			const { default: definition } = await import(`@checkfu/integrations/providers/${id}`)
			return { id, reference: definition.reference }
		}),
	)
	return curatedProviders(definitions)
}

/** Convert a whole feed. Reads own values of a JSON object only. */
export function importFeed(body, previous, curatedProviders, found = today) {
	const entries =
		body !== null && typeof body === "object" && !Array.isArray(body) ? Object.values(body) : []
	const candidates = entries.map((entry) => candidate(entry, found)).filter((row) => row !== null)
	const { rows, counts } = importedRows(candidates, previous, curatedProviders)
	return { rows, counts: { feed: entries.length, ...counts, written: rows.length } }
}

async function previousRows(file) {
	try {
		return readRows(await readFile(file, "utf8"))
	} catch (error) {
		if (error instanceof Error && "code" in error && error.code === "ENOENT") {
			return []
		}
		throw error
	}
}

if (import.meta.main) {
	if (process.argv.length > 2) {
		throw new Error("Usage: bun scripts/import-provider-index.mjs")
	}
	const response = await fetch(feed, {
		redirect: "error",
		signal: AbortSignal.timeout(60_000),
		headers: { "user-agent": "checkfu/integrations provider index importer" },
	})
	if (!response.ok) {
		throw new Error(`models.dev returned HTTP ${response.status}`)
	}
	const text = await response.text()
	if (text.length > feedBytes) {
		throw new Error("models.dev feed exceeded its size limit")
	}
	await mkdir(folder, { recursive: true })
	const output = new URL("providers.jsonl", folder)
	const { rows, counts } = importFeed(JSON.parse(text), await previousRows(output), await curated())
	if (rows.length === 0) {
		throw new Error("Unexpected models.dev feed: no usable provider")
	}
	const staging = new URL(output.href + ".next")
	await writeFile(staging, writeRows(rows))
	await rename(staging, output)
	console.log(JSON.stringify(counts))
}
