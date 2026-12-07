// Generated from catalog/services/miro.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Miro",
  "mcp": {
    "url": "https://mcp.miro.com/",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Miro",
      "permissions": "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.miro.com/",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Miro","mcp":{"url":"https://mcp.miro.com/","auth":["oauth"]}} as const
