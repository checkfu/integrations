// Generated from catalog/services/baserow.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Baserow",
  "mcp": {
    "url": "https://api.baserow.io/mcp",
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
      "label": "Sign in to Baserow MCP",
      "discover": "https://api.baserow.io/mcp",
      "registration": "client_id_document",
      "permissions": "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default."
    }
  },
  "settings": [
    {
      "id": "table_id",
      "label": "Baserow table ID",
      "placeholder": "12345",
      "pattern": "^[1-9][0-9]{0,18}$",
      "help": "Enter the table ID shown in the table URL or API documentation."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Baserow","mcp":{"url":"https://api.baserow.io/mcp","auth":["oauth"]}} as const
