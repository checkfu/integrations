import type { ServiceDefinition } from "./definition.js"
import { mcp_setup as generated } from "./generated/mcp-setup.js"
import { configuredMcpSetup } from "./mcp-setup-plan.js"
import type { McpSetup } from "./mcp-setup-plan.js"
import { integrationUrl } from "./templates.js"
import type { Values } from "./templates.js"

export type { McpSetup, McpSetupAuthentication } from "./mcp-setup-plan.js"

const setups: Readonly<Partial<Record<string, McpSetup>>> = generated

export function mcpSetup(source: string | ServiceDefinition): McpSetup | undefined {
	if (typeof source === "string") {
		return Object.hasOwn(setups, source) ? setups[source] : undefined
	}
	return configuredMcpSetup(source)
}

export function mcpSetupUrl(source: string | ServiceDefinition, settings: Values = {}): string {
	const setup = mcpSetup(source)
	if (setup === undefined) {
		throw new Error("Unknown curated MCP connector.")
	}
	return integrationUrl(setup.url, setup.settings, settings).href
}
