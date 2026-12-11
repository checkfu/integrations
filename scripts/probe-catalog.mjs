// Probes each curated service without a credential: the credential check must demand one, the OAuth
// endpoints must exist, and the MCP server must answer with the registration the YAML records.
// `ok: true` confirms the YAML, `ok: false` makes it suspect (a 404, a 405, or metadata that disagrees),
// and `ok: null` neither confirms nor contradicts it: a 400 for the missing credential, a GraphQL
// error in a 200, a server error, or no answer.
// Usage: bun scripts/probe-catalog.mjs [service id …]
// With ids, only those services are probed and the other entries are kept.
import { readdir, readFile, writeFile } from "node:fs/promises"
import { checkRequest } from "../src/api.ts"
import { readDefinition } from "./catalog-yaml.mjs"
import { makeCatalogProbeRequest, probeMcpRegistrationMethods } from "./mcp-probe.mjs"

const catalogDirectory = new URL("../catalog/", import.meta.url)
const outputFile = new URL("probes.json", catalogDirectory)
const send = makeCatalogProbeRequest()

// One request in flight per host; a host that answers with Retry-After is left alone for the run.
const hosts = new Map()
const limited = new Set()
async function request(target, init) {
	const host = new URL(target).host
	if (limited.has(host)) {
		return { limited: true }
	}
	const previous = hosts.get(host) ?? Promise.resolve()
	const current = previous.then(async () => {
		if (limited.has(host)) {
			return { limited: true }
		}
		const response = await send(target, init).catch(() => null)
		if (response?.headers.has("retry-after")) {
			limited.add(host)
		}
		return response
	})
	hosts.set(
		host,
		current.catch(() => null),
	)
	return current
}

const answered = (response) => response !== null && response.limited !== true
const failed = (response) =>
	response?.limited === true ? { skipped: "rate limited" } : { ok: null, status: null }
const suspect = (status) => status === 404 || status === 405

async function probeApi(definition) {
	const api = definition.reference.surfaces?.api
	if (api?.check === undefined) {
		return undefined
	}
	if (api.base_url?.includes("{")) {
		return { skipped: "tenant host" }
	}
	const accepted = api.accepts?.[0]
	if (accepted?.send?.path !== undefined || /\{token\}|\{credential\./u.test(api.check.request)) {
		return { skipped: "credential in path" }
	}
	let built
	try {
		built = checkRequest(definition.id, accepted?.credential)
	} catch (error) {
		if (/^Missing (setting|credential field)/u.test(error.message)) {
			return { skipped: "needs a setting" }
		}
		if (error.message.startsWith("A body credential check")) {
			return { skipped: "credential in body" }
		}
		throw error
	}
	const body = built.body === null ? undefined : await built.text()
	const response = await request(built.url, {
		method: built.method,
		headers: Object.fromEntries(built.headers),
		body,
	})
	if (!answered(response)) {
		return failed(response)
	}
	if (response.status === 401 || response.status === 403) {
		return { ok: true, status: response.status }
	}
	return { ok: suspect(response.status) ? false : null, status: response.status }
}

const metadataInit = { method: "GET", headers: { accept: "application/json" } }
function metadata(response) {
	if (!answered(response) || response.status !== 200) {
		return null
	}
	try {
		const value = JSON.parse(response.body)
		return typeof value?.authorization_endpoint === "string" ? value : null
	} catch {
		return null
	}
}

async function probeOauth(definition) {
	const oauth = Object.values(definition.reference.credentials ?? {}).find(
		(credential) =>
			credential.type === "oauth" &&
			typeof credential.authorization_url === "string" &&
			!credential.authorization_url.includes("{"),
	)
	if (oauth === undefined) {
		return undefined
	}
	const origin = new URL(oauth.authorization_url).origin
	const found =
		metadata(await request(`${origin}/.well-known/oauth-authorization-server`, metadataInit)) ??
		metadata(await request(`${origin}/.well-known/openid-configuration`, metadataInit))
	// Metadata at the origin can belong to another product on the same host (a sign-in or MCP server),
	// so it is compared only when it names the YAML's authorization endpoint.
	if (found?.authorization_endpoint !== oauth.authorization_url) {
		const response = await request(oauth.authorization_url, { method: "GET", headers: {} })
		if (!answered(response)) {
			return failed(response)
		}
		if (suspect(response.status)) {
			return { ok: false, status: response.status }
		}
		return { ok: response.status < 500 ? true : null, status: response.status }
	}
	const mismatches = []
	if (
		typeof oauth.token_url === "string" &&
		!oauth.token_url.includes("{") &&
		found.token_endpoint !== oauth.token_url
	) {
		mismatches.push("token_endpoint")
	}
	if (
		typeof oauth.client_auth === "string" &&
		Array.isArray(found.token_endpoint_auth_methods_supported) &&
		!found.token_endpoint_auth_methods_supported.includes(oauth.client_auth)
	) {
		mismatches.push("token_endpoint_auth_methods_supported")
	}
	// A server may leave scopes out of scopes_supported (RFC 8414 section 2), so a missing one is noted only.
	const unlisted = Array.isArray(found.scopes_supported)
		? (oauth.scopes ?? []).filter((scope) => !found.scopes_supported.includes(scope))
		: []
	return {
		ok: mismatches.length === 0,
		metadata: true,
		...(mismatches.length === 0 ? {} : { mismatches }),
		...(unlisted.length === 0 ? {} : { unlisted_scopes: unlisted }),
	}
}

async function probeMcp(definition) {
	const mcp = definition.reference.surfaces?.mcp
	if (typeof mcp?.url !== "string") {
		return undefined
	}
	if (mcp.url.includes("{")) {
		return { skipped: "tenant host" }
	}
	const host = new URL(mcp.url).host
	if (limited.has(host)) {
		return { skipped: "rate limited" }
	}
	const row = {
		url: mcp.url,
		transport: /\/sse\/?$/u.test(new URL(mcp.url).pathname) ? "sse" : "streamable-http",
		auth: (mcp.accepts ?? []).some((rule) => rule.send !== undefined) ? "key" : undefined,
	}
	let handshake = null
	const methods = await probeMcpRegistrationMethods(row, (target, init) =>
		request(target, init).then((response) => {
			if (target === new URL(mcp.url).href && handshake === null) {
				handshake = response
			}
			return response?.limited === true ? null : response
		}),
	).catch(() => [])
	if (handshake?.limited === true) {
		return { skipped: "rate limited" }
	}
	// A 401 or 200 shows the server is there even when its metadata cannot confirm the registration,
	// for example when it names its origin rather than this URL as the resource.
	if (
		methods.length === 0 ||
		(methods.length === 1 && methods[0] === "key" && mcp.registration !== undefined)
	) {
		const status = handshake?.status ?? null
		return { ok: suspect(status) ? false : null, status }
	}
	const registration = mcp.registration === "pre_registered" ? "preregistered" : mcp.registration
	return registration === undefined
		? { ok: true, registration: methods[0] }
		: methods.includes(registration)
			? { ok: true, registration: registration ?? methods[0] }
			: { ok: false, registration: methods[0] }
}

async function probe(definition) {
	if (definition.reference.probe === false) {
		return { skipped: "opted out" }
	}
	const [api, oauth, mcp] = await Promise.all([
		probeApi(definition),
		probeOauth(definition),
		probeMcp(definition),
	])
	return Object.fromEntries(
		Object.entries({ api, mcp, oauth }).filter(([, value]) => value !== undefined),
	)
}

const only = new Set(process.argv.slice(2))
const previous = await readFile(outputFile, "utf8").then(JSON.parse, () => ({}))
const result = only.size === 0 ? {} : { ...previous }
const files = (await readdir(new URL("services/", catalogDirectory)))
	.filter((file) => file.endsWith(".yaml"))
	.sort()
const definitions = []
for (const file of files) {
	const definition = readDefinition(
		file,
		await readFile(new URL(`services/${file}`, catalogDirectory), "utf8"),
	)
	if (only.size === 0 || only.has(definition.id)) {
		definitions.push(definition)
	}
}
let next = 0
await Promise.all(
	Array.from({ length: Math.min(8, definitions.length) }, async () => {
		while (next < definitions.length) {
			const definition = definitions[next++]
			const entry = await probe(definition)
			if (Object.keys(entry).length > 0) {
				result[definition.id] = entry
			} else {
				delete result[definition.id]
			}
			process.stderr.write(`${definition.id}: ${JSON.stringify(entry)}\n`)
		}
	}),
)
const sorted = Object.fromEntries(
	Object.entries(result).sort(([left], [right]) => left.localeCompare(right, "en")),
)
await writeFile(outputFile, JSON.stringify(sorted, null, 2) + "\n")
