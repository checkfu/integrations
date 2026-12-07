// Generated from catalog/services/clickup.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "ClickUp",
  "mcp": {
    "url": "https://mcp.clickup.com/mcp",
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
      "label": "Sign in with ClickUp",
      "permissions": "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.",
      "discover": "https://mcp.clickup.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"ClickUp","mcp":{"url":"https://mcp.clickup.com/mcp","auth":["oauth"]}} as const
