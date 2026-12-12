import { isOwnKey } from "./own-key.js"
import { connectors } from "./generated/connectors.js"
import { headersForCredential, integrationUrl } from "./templates.js"
import type {
	CredentialDefinition,
	CredentialSend,
	McpSurface,
	ServiceDefinition,
	SettingField,
} from "./definition.js"
import type { Values } from "./templates.js"

export { connectors }
export { toolEffect } from "./effects.js"
export type { Effect, ToolEffectOptions } from "./effects.js"
export { fromRegistryEntry } from "./registry-connector.js"
export type { RegistryAuth, RegistryConnector, RegistryTransport } from "./registry-connector.js"

export interface ConnectorDefinition {
	readonly name: string
	readonly mcp: McpSurface
	readonly credentials: Readonly<Record<string, CredentialDefinition>>
	readonly settings?: ReadonlyArray<SettingField>
}

export type ConnectorId = keyof typeof connectors
export type ConnectorInput = string | ServiceDefinition | ConnectorDefinition

function getConnector(source: ConnectorInput): ConnectorDefinition {
	if (typeof source === "string") {
		if (!isOwnKey(connectors, source)) {
			throw new Error(`Unknown connector: ${source}`)
		}
		return connectors[source]
	}
	if ("mcp" in source) {
		return source
	}
	const { credentials, settings, surfaces } = source.reference
	if (surfaces.mcp === undefined) {
		throw new Error(`Service does not describe an MCP address: ${source.id}`)
	}
	return {
		name: source.name,
		mcp: surfaces.mcp,
		credentials,
		...(settings === undefined ? {} : { settings }),
	}
}

export function mcpUrl(source: ConnectorInput, settings: Values = {}): string {
	const connector = getConnector(source)
	return integrationUrl(connector.mcp.url, connector.settings, settings).href
}

export function credentialSend(
	source: ConnectorInput,
	credential: string,
): CredentialSend | undefined {
	const connector = getConnector(source)
	const accepted = connector.mcp.accepts?.find((acceptance) => acceptance.credential === credential)
	if (accepted === undefined || !Object.hasOwn(connector.credentials, credential)) {
		throw new Error(`This MCP server does not accept credential: ${credential}`)
	}
	return accepted.send
}

export function credentialHeaders(
	source: ConnectorInput,
	credential: string,
	values: Values,
): Headers {
	return headersForCredential(credentialSend(source, credential), values)
}

export { deadGrantErrors } from "./dead-grants.js"
