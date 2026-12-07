// Generated from catalog/services/calcom.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Cal.com",
  "mcp": {
    "url": "https://mcp.cal.com/mcp",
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
      "label": "Sign in with Cal.com",
      "permissions": "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.",
      "discover": "https://mcp.cal.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Cal.com","mcp":{"url":"https://mcp.cal.com/mcp","auth":["oauth"]}} as const
