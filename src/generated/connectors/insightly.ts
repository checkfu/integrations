// Generated from catalog/services/insightly.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Insightly CRM",
  "mcp": {
    "url": "https://mcp.insightly.com/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_login"
      }
    ]
  },
  "credentials": {
    "mcp_login": {
      "type": "oauth_discovered",
      "label": "Sign in to Insightly CRM MCP",
      "discover": "https://mcp.insightly.com/mcp",
      "registration": "dynamic",
      "permissions": "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions."
    }
  },
  "settings": [
    {
      "id": "pod",
      "label": "Insightly API pod",
      "placeholder": "na1",
      "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
      "help": "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Insightly CRM","mcp":{"url":"https://mcp.insightly.com/mcp","auth":["oauth"]}} as const
