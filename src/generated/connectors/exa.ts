// Generated from catalog/services/exa.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Exa",
  "mcp": {
    "url": "https://mcp.exa.ai/mcp"
  },
  "credentials": {}
} as const satisfies ConnectorDefinition

export const preset = {"name":"Exa","mcp":{"url":"https://mcp.exa.ai/mcp","auth":[]}} as const
