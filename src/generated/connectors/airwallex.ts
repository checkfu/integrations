// Generated from catalog/services/airwallex.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Airwallex",
  "mcp": {
    "url": "https://mcp.sandbox.airwallex.com/docs"
  },
  "credentials": {}
} as const satisfies ConnectorDefinition

export const preset = {"name":"Airwallex","mcp":{"url":"https://mcp.sandbox.airwallex.com/docs","auth":[]}} as const
