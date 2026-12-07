// Generated from catalog/services/klaviyo.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Klaviyo",
  "mcp": {
    "url": "https://mcp.klaviyo.com/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Klaviyo",
      "permissions": "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.klaviyo.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Klaviyo","mcp":{"url":"https://mcp.klaviyo.com/mcp","auth":["oauth"]}} as const
