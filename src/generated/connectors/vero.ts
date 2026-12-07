// Generated from catalog/services/vero.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Vero",
  "mcp": {
    "url": "https://mcp.getvero.com/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "mcp_login"
      }
    ]
  },
  "credentials": {
    "mcp_login": {
      "type": "oauth_discovered",
      "label": "Sign in to Vero MCP",
      "discover": "https://mcp.getvero.com/mcp",
      "registration": "client_id_document",
      "permissions": "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Vero","mcp":{"url":"https://mcp.getvero.com/mcp","auth":["oauth"]}} as const
