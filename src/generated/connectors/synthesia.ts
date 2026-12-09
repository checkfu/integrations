// Generated from catalog/services/synthesia.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Synthesia",
  "mcp": {
    "url": "https://mcp.synthesia.io/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to Synthesia MCP",
      "permissions": "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting.",
      "discover": "https://mcp.synthesia.io/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Synthesia","mcp":{"url":"https://mcp.synthesia.io/mcp","auth":["oauth"]}} as const
