import { readFile } from "node:fs/promises"
import { parse } from "yaml"
import { readDefinition, validateReference } from "./catalog-yaml.mjs"
import { makeSourceRequest } from "./mcp-probe.mjs"

const paths = process.argv.slice(2)
if (
	paths.length === 0 ||
	paths.some((path) => !/^catalog\/(services|providers)\/[a-z0-9-]+\.yaml$/u.test(path))
) {
	throw new Error("Usage: bun scripts/check-sources.mjs catalog/services/example.yaml …")
}
const send = makeSourceRequest()
// Match Checkfu's import budget for a document with an explicit operation selection.
const sendSelectedDocument = makeSourceRequest({ maximumBytes: 16 * 1024 * 1024 })
const sources = new Map()

function text(value) {
	const entities = { amp: "&", apos: "'", gt: ">", lt: "<", nbsp: " ", quot: '"' }
	return value
		.replaceAll(/&(amp|apos|gt|lt|nbsp|quot|#\d{1,7}|#x[\da-f]{1,6});/giu, (_, entity) => {
			if (entity[0] !== "#") {
				return entities[entity.toLowerCase()]
			}
			const hexadecimal = entity[1].toLowerCase() === "x"
			const point = Number.parseInt(entity.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10)
			return point <= 0x10_ff_ff ? String.fromCodePoint(point) : " "
		})
		.replaceAll(/[\s`]+/gu, " ")
		.trim()
}

async function fetchDocument(url, request) {
	let current = new URL(url)
	for (let redirects = 0; redirects <= 4; redirects++) {
		current.hash = ""
		const response = await request(current.href, { method: "GET", headers: { accept: "*/*" } })
		if (response?.status === 200) {
			return response
		}
		const location = response?.headers.get("location")
		if (
			response === null ||
			response.status < 300 ||
			response.status >= 400 ||
			location === null ||
			location === undefined
		) {
			throw new Error(response === null ? "destination refused" : `HTTP ${response.status}`)
		}
		current = new URL(location, current)
	}
	throw new Error("too many redirects")
}

function source(url, selected) {
	const key = selected ? `selected:${url}` : url
	if (!sources.has(key)) {
		sources.set(key, fetchDocument(url, selected ? sendSelectedDocument : send))
	}
	return sources.get(key)
}

for (const path of paths) {
	const [, folder, file] = path.split("/")
	const definition = readDefinition(file, await readFile(path, "utf8"))
	validateReference(definition.reference, folder)
	const api = definition.reference.surfaces?.api
	const document = api?.type === "openapi" ? api.description : undefined
	const selectedDocument = (api?.document_operations?.length ?? 0) > 0 ? document : undefined
	for (const [area, evidence] of Object.entries(definition.reference.sources)) {
		let quoteFound = evidence.quote === undefined
		for (const url of evidence.from) {
			try {
				const { body, headers } = await source(url, url === selectedDocument)
				if (body.trim() === "") {
					throw new Error("empty document")
				}
				if (!quoteFound) {
					const contentType = headers.get("content-type") ?? ""
					const page = /(?:java|ecma)script/iu.test(contentType)
						? body
						: body
								.replaceAll(/<\/?(?:a|code|em|strong|span|b|i)\b[^>]*>/giu, "")
								.replaceAll(/<[^>]*>/gu, " ")
					quoteFound = text(page).includes(text(evidence.quote))
				}
				console.log(`OK ${definition.id}/${area} ${url}`)
			} catch (error) {
				process.exitCode = 1
				console.error(`REVIEW ${definition.id}/${area} ${url} (${error.message})`)
			}
		}
		if (!quoteFound) {
			process.exitCode = 1
			console.error(`REVIEW ${definition.id}/${area} quote did not match fetched text`)
		}
	}
	if (document !== undefined) {
		try {
			const { body } = await source(document, document === selectedDocument)
			const spec = parse(body)
			if (
				typeof (spec?.openapi ?? spec?.swagger) !== "string" ||
				spec.paths === null ||
				spec.paths === undefined
			) {
				throw new Error("expected OpenAPI version and paths")
			}
			console.log(`OK ${definition.id}/OpenAPI ${document}`)
		} catch (error) {
			process.exitCode = 1
			console.error(`REVIEW ${definition.id}/OpenAPI ${document} (${error.message})`)
		}
	}
}
