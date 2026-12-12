// Checks each credential check and API action against the vendor's OpenAPI document.
// Usage: bun scripts/openapi-conformance.mjs [service id …]
// With ids, only those services are fetched and the other entries are kept.
import { createHash } from "node:crypto"
import { readdir, readFile, writeFile } from "node:fs/promises"
import { parse } from "yaml"
import { readDefinition } from "./catalog-yaml.mjs"
import { makeSourceRequest } from "./mcp-probe.mjs"

const catalogDirectory = new URL("../catalog/", import.meta.url)
const outputFile = new URL("openapi-conformance.json", catalogDirectory)
const send = makeSourceRequest({ timeoutMs: 60_000, maximumBytes: 64 * 1024 * 1024 })
const formMediaType = "application/x-www-form-urlencoded"

async function fetchDocument(url) {
	let current = new URL(url)
	for (let redirects = 0; redirects <= 4; redirects++) {
		current.hash = ""
		const response = await send(current.href, { method: "GET", headers: { accept: "*/*" } })
		if (response?.status === 200) {
			return response.body
		}
		const location = response?.headers.get("location")
		if (
			response === null ||
			response.status < 300 ||
			response.status >= 400 ||
			location === null ||
			location === undefined
		) {
			throw new Error(response === null ? "destination refused" : String(response.status))
		}
		current = new URL(location, current)
	}
	throw new Error("too many redirects")
}

function parseDocument(body) {
	const trimmed = body.trimStart()
	const document = trimmed.startsWith("{")
		? JSON.parse(body)
		: parse(body, { logLevel: "error", maxAliasCount: -1 })
	if (document === null || typeof document !== "object" || typeof document.paths !== "object") {
		throw new Error("not an OpenAPI document")
	}
	return document
}

function resolve(document, value, seen = new Set()) {
	if (value === null || typeof value !== "object" || typeof value.$ref !== "string") {
		return value
	}
	if (!value.$ref.startsWith("#/") || seen.has(value.$ref)) {
		return undefined
	}
	let target = document
	for (const part of value.$ref.slice(2).split("/")) {
		target = target?.[part.replaceAll("~1", "/").replaceAll("~0", "~")]
	}
	return resolve(document, target, new Set([...seen, value.$ref]))
}

const segments = (path) => path.split("/").filter((segment) => segment !== "")
// The path of a URL whose host may hold a {setting}.
const urlPath = (url) => segments(URL.parse(url.replaceAll(/\{[^}]*\}/gu, "x"))?.pathname ?? "")
const shape = (segment) => segment.replaceAll(/\{[^}]*\}/gu, "{}")

function serverPrefix(document, documentBase) {
	if (documentBase !== undefined) {
		return urlPath(documentBase)
	}
	if (typeof document.basePath === "string") {
		return segments(document.basePath)
	}
	const server = document.servers?.[0]
	if (typeof server?.url !== "string") {
		return []
	}
	const url = server.url.replaceAll(/\{([^}]+)\}/gu, (_, name) =>
		String(server.variables?.[name]?.default ?? name),
	)
	return segments(URL.parse(url, "https://placeholder.invalid/")?.pathname ?? "")
}

// An exact path wins. Otherwise a fixed request segment such as "me" may fill a documented parameter.
function findOperation(documents, documentBase, method, requestSegments) {
	for (const fills of [false, true]) {
		for (const document of documents) {
			const prefix = serverPrefix(document, documentBase)
			for (const [path, rawItem] of Object.entries(document.paths)) {
				const item = resolve(document, rawItem)
				const operation = item?.[method]
				if (operation === undefined) {
					continue
				}
				const full = [...prefix, ...segments(path)].map(shape)
				const same = (segment, index) =>
					segment === requestSegments[index] ||
					(fills && segment === "{}" && !requestSegments[index].includes("{"))
				if (full.length === requestSegments.length && full.every(same)) {
					return { document, item, operation }
				}
			}
		}
	}
	return null
}

function parameters({ document, item, operation }) {
	const byKey = new Map()
	for (const raw of [...(item.parameters ?? []), ...(operation.parameters ?? [])]) {
		const parameter = resolve(document, raw)
		if (typeof parameter?.name === "string") {
			byKey.set(`${parameter.in}:${parameter.name}`, parameter)
		}
	}
	return [...byKey.values()]
}

function requestMediaTypes({ document, operation }) {
	if (document.swagger !== undefined) {
		const sendsBody = parameters({ document, item: {}, operation }).some(
			(parameter) => parameter.in === "body" || parameter.in === "formData",
		)
		return sendsBody ? (operation.consumes ?? document.consumes ?? ["application/json"]) : []
	}
	const body = resolve(document, operation.requestBody)
	return Object.keys(body?.content ?? {})
}

// JSON with sorted keys, so the hash ignores key order and spacing.
function canonical(value) {
	if (Array.isArray(value)) {
		return `[${value.map(canonical).join(",")}]`
	}
	if (value !== null && typeof value === "object") {
		return `{${Object.keys(value)
			.sort()
			.map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`)
			.join(",")}}`
	}
	return JSON.stringify(value) ?? "null"
}

const mediaType = (value) => value.split(";")[0].trim().toLowerCase()

function successSchema({ document, operation }, status) {
	const response = resolve(
		document,
		operation.responses?.[String(status)] ?? operation.responses?.["2XX"],
	)
	if (response === undefined) {
		return undefined
	}
	if (document.swagger !== undefined) {
		return resolve(document, response.schema)
	}
	const content = response.content ?? {}
	const json =
		Object.keys(content).find((type) =>
			/^application\/(?:[\w.-]+\+)?json$/u.test(mediaType(type)),
		) ?? Object.keys(content)[0]
	return json === undefined ? undefined : resolve(document, content[json]?.schema)
}

// The properties a schema can have, following $ref, allOf, oneOf and anyOf. Null when any part is open.
function properties(document, schema, seen = new Set()) {
	const resolved = resolve(document, schema)
	if (
		resolved === undefined ||
		resolved === null ||
		typeof resolved !== "object" ||
		seen.has(resolved)
	) {
		return null
	}
	const next = new Set([...seen, resolved])
	const parts = [...(resolved.allOf ?? []), ...(resolved.oneOf ?? []), ...(resolved.anyOf ?? [])]
	const own = resolved.properties ?? {}
	if (parts.length === 0 && Object.keys(own).length === 0) {
		return null
	}
	const merged = new Map(
		Object.entries(own).map(([name, value]) => [name, resolve(document, value)]),
	)
	for (const part of parts) {
		const inner = properties(document, part, next)
		if (inner === null) {
			return null
		}
		for (const [name, value] of inner) {
			merged.set(name, value)
		}
	}
	return merged
}

function hasField(document, schema, path) {
	let current = resolve(document, schema)
	for (const name of path.split(".")) {
		if (current?.type === "array" && current.items !== undefined) {
			if (name === "length") {
				return true
			}
			current = resolve(document, current.items)
			if (/^\d+$/u.test(name)) {
				continue
			}
		}
		const known = properties(document, current)
		if (known === null) {
			return true
		}
		if (!known.has(name)) {
			return false
		}
		current = known.get(name)
	}
	return true
}

function templateFields(value) {
	return typeof value === "string"
		? Array.from(value.matchAll(/\{([^}]+)\}/gu), ([, field]) => field)
		: []
}

function expectFields(value, prefix = "") {
	if (value === null || typeof value !== "object" || Array.isArray(value)) {
		return []
	}
	return Object.entries(value).flatMap(([key, inner]) => {
		const path = prefix === "" ? key : `${prefix}.${key}`
		return inner !== null && typeof inner === "object" && !Array.isArray(inner)
			? expectFields(inner, path)
			: [path]
	})
}

function securityFindings(documents, accepts) {
	const schemes = documents.flatMap((document) =>
		Object.values(document.components?.securitySchemes ?? document.securityDefinitions ?? {}).map(
			(scheme) => resolve(document, scheme),
		),
	)
	if (schemes.length === 0) {
		return []
	}
	const findings = []
	for (const { credential, send: rule } of accepts ?? []) {
		if (rule === undefined || "path" in rule) {
			continue
		}
		if ("query" in rule) {
			if (
				!schemes.some(
					(scheme) =>
						scheme.type === "apiKey" && scheme.in === "query" && scheme.name === rule.query,
				)
			) {
				findings.push(
					`G: ${credential} sends query parameter ${rule.query}, which no security scheme documents`,
				)
			}
			continue
		}
		if ("basic" in rule) {
			if (
				!schemes.some(
					(scheme) =>
						(scheme.type === "http" && scheme.scheme?.toLowerCase() === "basic") ||
						scheme.type === "basic",
				)
			) {
				findings.push(`G: ${credential} sends HTTP Basic, which no security scheme documents`)
			}
			continue
		}
		const header = rule.header.toLowerCase()
		const bearer = header === "authorization" && /^bearer\s/iu.test(rule.value)
		const matches = schemes.some(
			(scheme) =>
				(bearer &&
					((scheme.type === "http" && scheme.scheme?.toLowerCase() === "bearer") ||
						scheme.type === "oauth2" ||
						scheme.type === "openIdConnect")) ||
				(scheme.type === "apiKey" &&
					scheme.in === "header" &&
					scheme.name?.toLowerCase() === header) ||
				(header === "authorization" && scheme.type === "http"),
		)
		if (!matches) {
			findings.push(
				`G: ${credential} sends ${bearer ? "a bearer token" : `header ${rule.header}`}, which no security scheme documents`,
			)
		}
	}
	return findings
}

function checkRequest(documents, definition, request, { action, check }) {
	const api = definition.reference.surfaces.api
	const settings = new Set((definition.reference.settings ?? []).map((setting) => setting.id))
	const [verb, target] = request.split(" ")
	const method = verb.toLowerCase()
	const [path, query = ""] = target.split("?")
	const requestSegments = [...urlPath(api.base_url ?? "https://x/"), ...segments(path)].map(shape)
	const found = findOperation(documents, api.document_base_url, method, requestSegments)
	if (found === null) {
		return { findings: [`A: ${verb} ${path} is not in the document`], read: null }
	}
	const findings = []
	const documented = parameters(found)
	const inputs = Object.entries(action?.input ?? {})
	const pathFields = new Set(templateFields(path))
	const queryInputs = new Set(
		inputs
			.filter(
				([name, field]) =>
					!pathFields.has(name) &&
					(field.in === "query" ||
						(field.in === undefined && (method === "get" || method === "head"))),
			)
			.map(([name]) => name),
	)
	const fixedQuery = new Set(new URLSearchParams(query).keys())
	for (const parameter of documented) {
		if (parameter.required !== true || parameter.in !== "query") {
			continue
		}
		if (!fixedQuery.has(parameter.name) && !queryInputs.has(parameter.name)) {
			findings.push(`B: missing required query '${parameter.name}'`)
		}
	}
	const documentedQuery = new Set(
		documented.filter((parameter) => parameter.in === "query").map((parameter) => parameter.name),
	)
	for (const [name, field] of inputs) {
		if (field.in === "query" && !documentedQuery.has(name)) {
			findings.push(`C: input '${name}' is not a documented query parameter`)
		}
		if (field.in === "path" && !documented.some((parameter) => parameter.in === "path")) {
			findings.push(`C: input '${name}' is not a documented path parameter`)
		}
	}
	const sendsBody =
		check?.body !== undefined ||
		inputs.some(
			([name, field]) =>
				!pathFields.has(name) &&
				!settings.has(name) &&
				field.in !== "query" &&
				(field.in === "body" || (method !== "get" && method !== "head")),
		)
	if (sendsBody) {
		const expected =
			action?.request_media_type ?? (api.body === "form" ? formMediaType : "application/json")
		const types = requestMediaTypes(found).map(mediaType)
		if (types.length > 0 && !types.includes(expected) && !types.includes("*/*")) {
			findings.push(`D: sends ${expected}; the document accepts ${types.join(", ")}`)
		}
	}
	const status = action?.success_status ?? 200
	const responses = Object.keys(found.operation.responses ?? {})
	if (
		responses.length > 0 &&
		!responses.includes(String(status)) &&
		!responses.includes(`${String(status)[0]}XX`)
	) {
		findings.push(
			`E: success status ${status} is not a documented response (${responses.join(", ")})`,
		)
	}
	if (check !== undefined) {
		const schema = successSchema(found, status)
		if (schema !== undefined) {
			const named = [
				...templateFields(check.account),
				...expectFields(check.expect),
				...(check.response_fields ?? []),
			]
			for (const field of new Set(named)) {
				if (!hasField(found.document, schema, field)) {
					findings.push(`F: '${field}' is not in the documented success response`)
				}
			}
		}
	}
	return { findings, read: { parameters: documented, operation: found.operation } }
}

async function conformance(id, definition) {
	const api = definition.reference.surfaces.api
	const urls = [api.description, ...(api.more_descriptions ?? [])]
	const requests = new Map()
	if (api.check?.request !== undefined) {
		requests.set(api.check.request, { check: api.check })
	}
	for (const action of api.actions ?? []) {
		requests.set(action.request, { ...requests.get(action.request), action })
	}
	const documents = []
	try {
		for (const url of urls) {
			documents.push(parseDocument(await fetchDocument(url)))
		}
	} catch (error) {
		return {
			document: api.description,
			error: error instanceof Error ? error.message : String(error),
			operations: {},
		}
	}
	const security = api.check === undefined ? [] : securityFindings(documents, api.accepts)
	const operations = {}
	const read = {}
	for (const request of [...requests.keys()].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))) {
		const roles = requests.get(request)
		const checked = checkRequest(documents, definition, request, roles)
		const findings = [...checked.findings, ...(roles.check === undefined ? [] : security)]
		operations[request] = findings.length === 0 ? "ok" : [...new Set(findings)].sort()
		read[request] = checked.read
	}
	// Only what the checks read is hashed. Some documents change on every request (Hugging Face
	// writes the current time into parameter defaults), so a hash of the whole document never settles.
	const schemes = documents.map(
		(document) => document.components?.securitySchemes ?? document.securityDefinitions ?? null,
	)
	return {
		document: api.description,
		...(urls.length > 1 ? { more: urls.slice(1) } : {}),
		sha256: createHash("sha256").update(canonical({ read, schemes })).digest("hex"),
		operations,
	}
}

const only = new Set(process.argv.slice(2))
const previous = await readFile(outputFile, "utf8").then(JSON.parse, () => ({}))
const result = only.size === 0 ? {} : { ...previous }
const files = (await readdir(new URL("services/", catalogDirectory)))
	.filter((file) => file.endsWith(".yaml"))
	.sort()
for (const file of files) {
	const definition = readDefinition(
		file,
		await readFile(new URL(`services/${file}`, catalogDirectory), "utf8"),
	)
	const api = definition.reference?.surfaces?.api
	if (api?.type !== "openapi" || api.description === undefined) {
		continue
	}
	if (only.size > 0 && !only.has(definition.id)) {
		continue
	}
	result[definition.id] = await conformance(definition.id, definition)
	const entry = result[definition.id]
	const findings = Object.values(entry.operations).filter((value) => value !== "ok").length
	process.stderr.write(
		`${definition.id}: ${entry.error ?? `${Object.keys(entry.operations).length} operations, ${findings} with findings`}\n`,
	)
}
const sorted = Object.fromEntries(
	Object.entries(result).sort(([left], [right]) => left.localeCompare(right, "en")),
)
await writeFile(outputFile, JSON.stringify(sorted, null, 2) + "\n")
