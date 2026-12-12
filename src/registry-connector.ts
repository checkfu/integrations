import type { ConnectorDefinition } from "./connectors.js"
import { publicHttpsAddress } from "./public-address.js"
import { isMapping } from "./validation.js"

export type RegistryTransport = "streamable-http" | "sse"
export type RegistryAuth = "key" | "unknown"

export interface RegistryConnector extends ConnectorDefinition {
	readonly id: string
	readonly tier: "indexed"
	readonly domain: string
	readonly mcp: {
		readonly url: string
		readonly transport: RegistryTransport
		readonly auth: RegistryAuth
	}
}

const registryName = /^[a-z\d](?:[a-z\d.-]*[a-z\d])?\/[a-z\d](?:[a-z\d._-]*[a-z\d])?$/iu
const officialMetadata = "io.modelcontextprotocol.registry/official"

/** Convert a public remote from the MCP Registry JSON format. The host supplies any credentials. */
export function fromRegistryEntry(input: unknown): RegistryConnector | null {
	if (!isMapping(input)) {
		return null
	}
	const status = isMapping(input._meta) ? input._meta[officialMetadata] : undefined
	if (isMapping(status) && status.status !== undefined && status.status !== "active") {
		return null
	}
	const server = input.server ?? input
	if (
		!isMapping(server) ||
		typeof server.name !== "string" ||
		server.name.length > 200 ||
		!registryName.test(server.name) ||
		!Array.isArray(server.remotes)
	) {
		return null
	}
	const [, serverName] = server.name.split("/")
	if (serverName === undefined) {
		return null
	}
	const name = typeof server.title === "string" ? server.title.trim().slice(0, 128) : ""
	let legacy: RegistryConnector | null = null
	for (const remote of server.remotes) {
		if (!isMapping(remote) || (remote.type !== "streamable-http" && remote.type !== "sse")) {
			continue
		}
		const url = publicHttpsAddress(remote.url)
		if (url === null) {
			continue
		}
		const usesKey =
			Array.isArray(remote.headers) &&
			remote.headers.some((header) => isMapping(header) && header.isSecret === true)
		const connector: RegistryConnector = {
			id: server.name,
			name: name === "" ? serverName : name,
			domain: url.hostname,
			tier: "indexed",
			mcp: { url: url.href, transport: remote.type, auth: usesKey ? "key" : "unknown" },
			credentials: {},
		}
		if (remote.type === "streamable-http") {
			return connector
		}
		legacy ??= connector
	}
	return legacy
}
