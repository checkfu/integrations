import type { ServiceDefinition, SettingField } from "./definition.js"
import { mcp_setup as generated } from "./generated/mcp-setup.js"
import { integrationUrl, settingNames } from "./templates.js"
import type { Values } from "./templates.js"

export interface McpSetup {
  readonly name: string
  readonly url: string
  readonly settings: readonly SettingField[]
}

const setups: Readonly<Partial<Record<string, McpSetup>>> = generated

export function mcpSetup(source: string | ServiceDefinition): McpSetup | undefined {
  if (typeof source === "string") return Object.hasOwn(setups, source) ? setups[source] : undefined
  const url = source.reference.surfaces.mcp?.url
  if (url === undefined) return undefined
  const names = settingNames(url)
  return {
    name: source.name, url,
    settings: source.reference.settings?.filter(({ id }) => names.has(id)) ?? [],
  }
}

export function mcpSetupUrl(source: string | ServiceDefinition, settings: Values = {}): string {
  const setup = mcpSetup(source)
  if (setup === undefined) throw new Error("Unknown curated MCP connector.")
  return integrationUrl(setup.url, setup.settings, settings).href
}
