// Generated from catalog/services/sinch.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Sinch",
  "mcp": {
    "url": "https://developers.sinch.com/mcp"
  },
  "credentials": {}
} as const satisfies ConnectorDefinition

export const preset = {"name":"Sinch","mcp":{"url":"https://developers.sinch.com/mcp","auth":[]}} as const
