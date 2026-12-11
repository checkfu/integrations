import { Resolver } from "node:dns/promises"
import { request } from "node:https"
import { BlockList, isIP } from "node:net"
import { setTimeout as pause } from "node:timers/promises"

const blocked = new BlockList()
for (const [address, prefix] of /** @type {Array<[string, number]>} */ ([
	["0.0.0.0", 8],
	["10.0.0.0", 8],
	["100.64.0.0", 10],
	["127.0.0.0", 8],
	["169.254.0.0", 16],
	["172.16.0.0", 12],
	["192.0.0.0", 24],
	["192.0.2.0", 24],
	["192.88.99.0", 24],
	["192.168.0.0", 16],
	["198.18.0.0", 15],
	["198.51.100.0", 24],
	["203.0.113.0", 24],
	["224.0.0.0", 3],
])) {
	blocked.addSubnet(address, prefix, "ipv4")
}
for (const [address, prefix] of /** @type {Array<[string, number]>} */ ([
	["2001::", 23],
	["2001:db8::", 32],
	["2002::", 16],
	["3fff::", 20],
])) {
	blocked.addSubnet(address, prefix, "ipv6")
}
const globalV6 = new BlockList()
globalV6.addSubnet("2000::", 3, "ipv6")

export function isPublicAddress(address) {
	const version = isIP(address)
	if (version === 4) {
		return !blocked.check(address, "ipv4")
	}
	return version === 6 && globalV6.check(address, "ipv6") && !blocked.check(address, "ipv6")
}

export function hasControlCharacter(value) {
	for (const character of value) {
		if (character < " " || character === "\u007F") {
			return true
		}
	}
	return false
}

function destination(value, allowQuery = false) {
	if (
		typeof value !== "string" ||
		!value.startsWith("https://") ||
		/[\s\\#{}]/u.test(value) ||
		hasControlCharacter(value) ||
		(!allowQuery && value.includes("?"))
	) {
		return null
	}
	const url = URL.parse(value)
	if (url === null || url.port !== "" || url.username !== "" || url.password !== "") {
		return null
	}
	const host = url.hostname
	if (
		!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/u.test(host) ||
		isIP(host) ||
		/\.(arpa|example|home|internal|invalid|lan|local|localdomain|localhost|onion|test)$/u.test(host)
	) {
		return null
	}
	return url
}

export function sourceDocumentUrl(value) {
	return typeof value === "string" ? destination(value.split("#", 1)[0], true) : null
}

export function mcpProbeAddress(value) {
	return destination(value)
}

async function publicAnswer(host) {
	const dns = new Resolver({ timeout: 1750, tries: 1 })
	const results = await Promise.allSettled([dns.resolve4(host), dns.resolve6(host)])
	const addresses = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []))
	if (addresses.length === 0 || addresses.some((ip) => !isPublicAddress(ip))) {
		return null
	}
	return addresses[0]
}

async function boundedBody(response, sse, maximumBytes) {
	const chunks = []
	let size = 0
	for await (const chunk of response) {
		size += chunk.length
		if (size > maximumBytes) {
			throw new Error("Response exceeded its byte limit")
		}
		chunks.push(chunk)
		if (sse) {
			const body = Buffer.concat(chunks).toString("utf8")
			if (
				initialized(body) ||
				/(?:^|\n)event:\s*endpoint\s*\r?\n(?:[^\n]+\n)*data:[^\n]+/u.test(body)
			) {
				return body
			}
		}
	}
	return Buffer.concat(chunks).toString("utf8")
}

/** Issue a bounded HTTPS request using only a prevalidated DNS answer for the connection. */
function publicRequest({ waitMs, allowQuery, timeoutMs, maximumBytes, userAgent }) {
	let nextStart = 0
	return async (target, { method, body, headers }) => {
		const url = destination(target, allowQuery)
		if (url === null) {
			return null
		}
		const scheduled = Math.max(Date.now(), nextStart)
		nextStart = scheduled + waitMs
		await pause(Math.max(0, scheduled - Date.now()))
		const address = await publicAnswer(url.hostname)
		if (address === null) {
			return null
		}
		const family = isIP(address)
		const signal = AbortSignal.timeout(timeoutMs)
		return new Promise((resolve, reject) => {
			const outgoing = request(
				url,
				{
					method,
					headers: {
						...headers,
						"user-agent": userAgent,
						"accept-encoding": "identity",
					},
					agent: false,
					family,
					signal,
					lookup: (_host, { all }, done) => {
						queueMicrotask(() => {
							if (all) {
								done(null, [{ address, family }])
							} else {
								done(null, address, family)
							}
						})
					},
				},
				(response) => {
					const status = response.statusCode
					const headers = new Headers(
						Object.entries(response.headersDistinct).flatMap(([name, values]) =>
							values.map((value) => /** @type {[string, string]} */ ([name, value])),
						),
					)
					if (method === "HEAD" || status < 200 || status >= 300) {
						response.destroy()
						resolve({ status, headers, body: "" })
						return
					}
					boundedBody(
						response,
						headers.get("content-type")?.includes("text/event-stream"),
						maximumBytes,
					).then((body) => resolve({ status, headers, body }), reject)
				},
			)
			outgoing.once("socket", (socket) => socket.once("error", reject))
			outgoing.once("error", reject)
			outgoing.end(body)
		})
	}
}

const repository = "(+https://github.com/checkfu/integrations)"

export function makeProbeRequest({ waitMs = 200 } = {}) {
	return publicRequest({
		waitMs,
		allowQuery: false,
		timeoutMs: 3500,
		maximumBytes: 96 * 1024,
		userAgent: "checkfu-integrations-mcp-index/1 " + repository,
	})
}

// For the curated catalog's credential checks, whose query comes from the YAML and never holds a credential.
export function makeCatalogProbeRequest({ waitMs = 200 } = {}) {
	return publicRequest({
		waitMs,
		allowQuery: true,
		timeoutMs: 3500,
		maximumBytes: 96 * 1024,
		userAgent: "checkfu-integrations-catalog-probe/1 " + repository,
	})
}

export function makeSourceRequest({ timeoutMs = 12_000, maximumBytes = 12 * 1024 * 1024 } = {}) {
	return publicRequest({
		waitMs: 200,
		allowQuery: true,
		timeoutMs,
		maximumBytes,
		userAgent: "checkfu-integrations-source-review/1 " + repository,
	})
}

function json(text) {
	try {
		return JSON.parse(text)
	} catch {
		return null
	}
}

function initialized(body) {
	const frames = body.startsWith("{")
		? [body]
		: body
				.split(/\r?\n/u)
				.filter((line) => line.startsWith("data:"))
				.map((line) => line.slice(5).trimStart())
	return frames.some((frame) => {
		const message = json(frame)
		return (
			message?.jsonrpc === "2.0" &&
			message.id === 1 &&
			typeof message.result?.protocolVersion === "string" &&
			typeof message.result?.serverInfo?.name === "string"
		)
	})
}

const metadataRequest = { method: "GET", headers: { accept: "application/json" } }
function objectResponse(response) {
	return response?.status === 200 && response.headers.get("content-type")?.includes("json")
		? json(response.body)
		: null
}

function advertisedMetadata(resource, response) {
	const challenge = response.headers.get("www-authenticate") ?? ""
	if (!/^Bearer\b/iu.test(challenge)) {
		return null
	}
	const metadataUrl = destination(challenge.match(/\bresource_metadata="([^"]{1,2048})"/iu)?.[1])
	return metadataUrl?.origin === resource.origin ? metadataUrl.href : null
}

async function oauthRegistration(resource, metadata, send, strictDiscovery) {
	if (
		destination(metadata?.resource)?.href !== resource.href ||
		!Array.isArray(metadata.authorization_servers)
	) {
		return []
	}
	const issuer = destination(metadata.authorization_servers[0])
	if (issuer === null) {
		return []
	}
	const suffix = issuer.pathname === "/" ? "" : issuer.pathname.replace(/\/$/u, "")
	const discovery = `${issuer.origin}/.well-known/oauth-authorization-server${suffix}`
	const authorization = objectResponse(await send(discovery, metadataRequest))
	if (
		destination(authorization?.issuer)?.href !== issuer.href ||
		destination(authorization.authorization_endpoint) === null ||
		destination(authorization.token_endpoint) === null
	) {
		return []
	}
	const methods = []
	if (authorization.client_id_metadata_document_supported === true) {
		methods.push("client_id_document")
	}
	if (destination(authorization.registration_endpoint) !== null) {
		methods.push("dynamic")
	}
	if (methods.length > 0) {
		return methods
	}
	if (
		strictDiscovery &&
		(Object.hasOwn(authorization, "registration_endpoint") ||
			(authorization.client_id_metadata_document_supported !== undefined &&
				typeof authorization.client_id_metadata_document_supported !== "boolean"))
	) {
		return []
	}
	return ["preregistered"]
}

async function handshakeRegistration(resource, reply, send, strictDiscovery) {
	const declared = advertisedMetadata(resource, reply)
	if (strictDiscovery && declared === null && reply.headers.has("www-authenticate")) {
		return []
	}
	const path = resource.pathname === "/" ? "" : resource.pathname
	const address = declared ?? `${resource.origin}/.well-known/oauth-protected-resource${path}`
	let response
	try {
		response = await send(address, metadataRequest)
	} catch {
		return []
	}
	if (response === null) {
		return []
	}
	const metadata = objectResponse(response)
	if (metadata?.resource === undefined && declared === null) {
		return !strictDiscovery || response.status === 404 || response.status === 410 ? ["none"] : []
	}
	return oauthRegistration(resource, metadata, send, strictDiscovery)
}

const initialize = JSON.stringify({
	jsonrpc: "2.0",
	id: 1,
	method: "initialize",
	params: {
		protocolVersion: "2025-11-25",
		capabilities: {},
		clientInfo: { name: "checkfu-mcp-index", version: "1" },
	},
})

export async function probeMcpRegistrationMethods(row, send, { strictDiscovery = false } = {}) {
	const resource = mcpProbeAddress(row.url)
	if (resource === null) {
		return []
	}
	const streamable = row.transport === "streamable-http"
	const reply = await send(
		resource.href,
		streamable
			? {
					method: "POST",
					headers: {
						"content-type": "application/json",
						accept: "application/json, text/event-stream",
					},
					body: initialize,
				}
			: { method: "GET", headers: { accept: "text/event-stream" } },
	)
	if (reply?.status === 401) {
		const address = advertisedMetadata(resource, reply)
		const metadata = address === null ? null : objectResponse(await send(address, metadataRequest))
		const methods = await oauthRegistration(resource, metadata, send, strictDiscovery)
		return methods.length === 0 && !strictDiscovery && row.auth === "key" ? ["key"] : methods
	}
	if (reply?.status !== 200) {
		return []
	}
	const content = reply.headers.get("content-type") ?? ""
	if (streamable) {
		return /^(application\/json|text\/event-stream)\b/iu.test(content) &&
			initialized(reply.body.trimStart())
			? handshakeRegistration(resource, reply, send, strictDiscovery)
			: []
	}
	const endpoint = reply.body.match(/(?:^|\n)event:\s*endpoint[^\n]*\ndata:\s*(\S+)/u)?.[1]
	const messages = endpoint === undefined ? null : destination(URL.parse(endpoint, resource)?.href)
	return content.startsWith("text/event-stream") && messages?.origin === resource.origin
		? handshakeRegistration(resource, reply, send, strictDiscovery)
		: []
}

export async function classifyMcp(row, send, options) {
	const [preferred] = await probeMcpRegistrationMethods(row, send, options)
	return preferred ?? null
}

export function qualifiedObservation(row, registration, date, previous) {
	const candidate = previous === undefined ? row : { ...row, found: previous.found }
	if (registration !== null) {
		return { ...candidate, registration, checked: date, status: "active", failedWeeks: 0 }
	}
	if (previous === undefined) {
		return null
	}
	const week = Math.floor((Date.parse(date + "T00:00:00Z") + 3 * 86_400_000) / 604_800_000)
	const failedWeeks =
		previous.status === "gone" || previous.lastFailureWeek === week
			? previous.failedWeeks
			: previous.lastFailureWeek === week - 1
				? previous.failedWeeks + 1
				: 1
	return {
		...candidate,
		registration: previous.registration,
		checked: date,
		status: failedWeeks >= 4 ? "gone" : "stale",
		failedWeeks,
		lastFailureWeek: week,
	}
}
