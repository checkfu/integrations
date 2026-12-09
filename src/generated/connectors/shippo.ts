// Generated from catalog/services/shippo.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Shippo",
  "mcp": {
    "url": "https://mcp.shippo.com",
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
      "label": "Sign in to Shippo MCP",
      "permissions": "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting.",
      "discover": "https://mcp.shippo.com",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Shippo","mcp":{"url":"https://mcp.shippo.com","auth":["oauth"]}} as const
