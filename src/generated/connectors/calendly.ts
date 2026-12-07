// Generated from catalog/services/calendly.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Calendly",
  "mcp": {
    "url": "https://mcp.calendly.com",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp"
      }
    ]
  },
  "credentials": {
    "mcp": {
      "type": "oauth_discovered",
      "label": "Sign in with Calendly",
      "permissions": "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.calendly.com",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Calendly","mcp":{"url":"https://mcp.calendly.com","auth":["oauth"]}} as const
