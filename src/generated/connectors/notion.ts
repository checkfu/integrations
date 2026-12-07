// Generated from catalog/services/notion.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Notion",
  "mcp": {
    "url": "https://mcp.notion.com/mcp",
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
      "label": "Sign in with Notion",
      "permissions": "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.notion.com/mcp"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Notion","mcp":{"url":"https://mcp.notion.com/mcp","auth":["oauth"]}} as const
