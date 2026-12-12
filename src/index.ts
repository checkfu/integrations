import type { RegistryAuth, RegistryTransport } from "./registry-connector.js"
import type { IndexedProviderFormat } from "./registry-provider.js"

export { indexedConnectors } from "./generated/index.js"
export { indexedProviders } from "./generated/indexed-providers.js"

export interface IndexedConnector {
	readonly id: string
	readonly name: string
	readonly domain: string
	readonly url: string
	readonly transport: RegistryTransport
	readonly auth: RegistryAuth
	readonly tier: "indexed"
	readonly source: "official"
	readonly source_id: string
	readonly found: string
	readonly checked: string
	/** A public handshake with no discovered OAuth metadata reports "none". */
	readonly registration: "client_id_document" | "dynamic" | "preregistered" | "key" | "none"
	readonly status: "active" | "stale" | "gone"
}

/** A model provider imported from models.dev. Unreviewed: label it so, and send a key only to `base_url`. */
export interface IndexedProviderRecord {
	readonly id: string
	readonly name: string
	readonly domain: string
	readonly base_url: string
	readonly format: IndexedProviderFormat
	readonly header: "Authorization" | "x-api-key"
	/** Present when the registry names a key variable other than `<ID>_API_KEY`. */
	readonly environment?: string
	readonly tier: "indexed"
	readonly source: "models.dev"
	readonly source_id: string
	readonly found: string
	readonly checked: string
	readonly status: "active" | "stale" | "gone"
	readonly documentation?: string
}
