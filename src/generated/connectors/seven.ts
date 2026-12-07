// Generated from catalog/services/seven.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "seven",
  "mcp": {
    "url": "https://mcp.seven.io/mcp",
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
      "label": "Sign in to seven MCP",
      "permissions": "The hosted MCP can use the seven account scopes approved during sign-in.",
      "discover": "https://mcp.seven.io/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"seven","mcp":{"url":"https://mcp.seven.io/mcp","auth":["oauth"]}} as const
