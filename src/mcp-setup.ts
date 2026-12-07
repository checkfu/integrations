import type { SettingField } from "./definition.js"
import { mcp_setup as generated } from "./generated/mcp-setup.js"
import { integrationUrl } from "./templates.js"
import type { Values } from "./templates.js"

export interface McpSetup {
  readonly name: string
  readonly url: string
  readonly settings: readonly SettingField[]
}

const setups: Readonly<Partial<Record<string, McpSetup>>> = generated

export function mcpSetup(source: string): McpSetup | undefined {
  return Object.hasOwn(setups, source) ? setups[source] : undefined
}

export function mcpSetupUrl(source: string, settings: Values = {}): string {
  const setup = mcpSetup(source)
  if (setup === undefined) throw new Error("Unknown curated MCP connector.")
  return integrationUrl(setup.url, setup.settings, settings).href
}
