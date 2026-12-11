import { execFileSync } from "node:child_process"
import { lstat, readFile, realpath } from "node:fs/promises"
import { join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import {
	definitionSources,
	readDefinition,
	staleSourceLines,
	validateReference,
} from "./catalog-yaml.mjs"
import { hasControlCharacter, makeSourceRequest, sourceDocumentUrl } from "./mcp-probe.mjs"

const trackedDefinition = /^catalog\/(services|providers)\/([a-z0-9-]+\.yaml)$/u
const redirectStatuses = new Set([301, 302, 303, 307, 308])
const maxRedirects = 4
const maxConcurrent = 24
const head = { method: "HEAD", headers: { accept: "*/*" } }

export function sourceCutoff(now) {
	const cutoff = new Date(now)
	const month = cutoff.getUTCMonth()
	cutoff.setUTCHours(0, 0, 0, 0)
	cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1)
	if (cutoff.getUTCMonth() !== month) {
		cutoff.setUTCDate(0)
	}
	return cutoff
}

export async function trackedCatalogSources(root) {
	const directory = await realpath(root)
	const tracked = execFileSync(
		"git",
		["ls-files", "-z", "--deduplicate", "--", "catalog/services", "catalog/providers"],
		{
			cwd: directory,
			encoding: "utf8",
		},
	)
		.split("\0")
		.sort()
	const citations = []
	for (const path of tracked) {
		const [, folder, file] = path.match(trackedDefinition) ?? []
		if (file === undefined) {
			continue
		}
		const absolute = join(directory, path)
		if (!(await lstat(absolute)).isFile() || (await realpath(absolute)) !== absolute) {
			throw new Error(`${path} is not a regular curated YAML file`)
		}
		const definition = readDefinition(file, await readFile(absolute, "utf8"))
		validateReference(definition.reference, folder)
		citations.push(...definitionSources(`${folder}/${file}`, definition))
	}
	return citations
}

export function groupSourceLinks(citations) {
	const targets = new Map()
	const seen = new Set()
	for (const source of citations) {
		const citation = JSON.stringify([source.path, source.area, source.read, source.url])
		if (seen.has(citation)) {
			continue
		}
		seen.add(citation)
		const url = sourceDocumentUrl(source.url)?.href ?? null
		const key = url ?? source.url
		if (!targets.has(key)) {
			targets.set(key, { url, citations: [] })
		}
		targets.get(key).citations.push(source)
	}
	return [...targets.values()]
}

const unconfirmed = (detail) => ({ status: "unconfirmed", detail })

export async function probeSourceLink(url, send) {
	let target = sourceDocumentUrl(url)
	if (target === null) {
		return unconfirmed("destination refused")
	}
	const visited = new Set()
	for (let redirects = 0; redirects <= maxRedirects; redirects++) {
		if (visited.has(target.href)) {
			return unconfirmed("redirect loop")
		}
		visited.add(target.href)
		let response
		try {
			response = await send(target.href, head)
		} catch (error) {
			const failure = /** @type {{ name?: unknown, code?: unknown } | undefined} */ (error)
			if (
				["AbortError", "TimeoutError"].includes(String(failure?.name)) ||
				failure?.code === "ETIMEDOUT"
			) {
				return unconfirmed("request timed out")
			}
			return unconfirmed("request failed")
		}
		if (response === null) {
			return unconfirmed("destination refused or DNS unavailable")
		}
		const { status, headers } = response
		if (redirectStatuses.has(status)) {
			const location = headers.get("location")
			if (!location) {
				return unconfirmed("redirect has no location")
			}
			if (redirects === maxRedirects) {
				return unconfirmed("redirect limit reached")
			}
			const redirect =
				/[\s\\{}]/u.test(location) || hasControlCharacter(location)
					? null
					: URL.parse(location, target)
			target = sourceDocumentUrl(redirect?.href)
			if (target === null) {
				return unconfirmed("redirect destination refused")
			}
			continue
		}
		const detail = `HTTP ${status}`
		if (status === 404 || status === 410) {
			return { status: "missing", detail }
		}
		if (status === 405 || status === 501) {
			return unconfirmed(`HEAD unavailable (${detail})`)
		}
		if ([401, 403, 407, 451].includes(status)) {
			return unconfirmed(`access refused (${detail})`)
		}
		if ([408, 425, 429].includes(status) || status >= 500) {
			return unconfirmed(`transient response (${detail})`)
		}
		if (
			status === 204 ||
			status === 205 ||
			(status === 200 && /^0+$/u.test(headers.get("content-length") ?? ""))
		) {
			return unconfirmed(`empty response (${detail})`)
		}
		return status === 200
			? { status: "answered", detail }
			: unconfirmed(`unexpected response (${detail})`)
	}
}

export async function reportSourceHealth(root, send, { now = new Date(), log = console.log } = {}) {
	const citations = await trackedCatalogSources(root)
	if (citations.length === 0) {
		throw new Error("No tracked curated source citations found")
	}
	const cutoff = sourceCutoff(now)
	const stale = staleSourceLines(citations, cutoff)
	log(
		`Sources read before ${cutoff.toISOString().slice(0, 10)} (one UTC calendar year ago): ${stale.length} of ${citations.length}`,
	)
	for (const line of stale) {
		log(line)
	}

	const targets = groupSourceLinks(citations)
	const observations = new Array(targets.length)
	let next = 0
	await Promise.all(
		Array.from({ length: Math.min(maxConcurrent, targets.length) }, async () => {
			while (next < targets.length) {
				const index = next++
				observations[index] = await probeSourceLink(targets[index].url, send)
			}
		}),
	)
	const counts = { answered: 0, missing: 0, unconfirmed: 0 }
	for (const [index, observation] of observations.entries()) {
		counts[observation.status]++
		if (observation.status === "answered") {
			continue
		}
		const { url, citations } = targets[index]
		log(`${observation.status.toUpperCase()} ${url ?? "(refused URL)"}: ${observation.detail}`)
		for (const { path, area } of citations) {
			log(`  ${path} ${area}`)
		}
	}
	log(
		`HEAD checks: ${targets.length} unique links, ${counts.answered} answered, ${counts.missing} missing, ${counts.unconfirmed} unconfirmed. Document contents were not checked.`,
	)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
	const root = fileURLToPath(new URL("../", import.meta.url))
	await reportSourceHealth(root, makeSourceRequest({ timeoutMs: 3500 }))
}
