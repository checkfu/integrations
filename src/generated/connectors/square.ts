// Generated from catalog/services/square.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Square",
  "mcp": {
    "url": "https://mcp.squareup.com/mcp",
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
      "label": "Sign in with Square",
      "permissions": "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.",
      "discover": "https://mcp.squareup.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Square","mcp":{"url":"https://mcp.squareup.com/mcp","auth":["oauth"]}} as const
