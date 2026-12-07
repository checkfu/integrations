// Generated from catalog/services/nocodb.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "NocoDB",
  "mcp": {
    "url": "https://app.nocodb.com/mcp",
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
      "label": "Sign in to NocoDB MCP",
      "discover": "https://app.nocodb.com/mcp",
      "registration": "dynamic",
      "permissions": "On the authorization screen, restrict access to the intended projects and select only the needed read tools."
    }
  },
  "settings": [
    {
      "id": "base_id",
      "label": "NocoDB base ID",
      "placeholder": "pfixture",
      "pattern": "^p_?[A-Za-z0-9]{1,63}$",
      "help": "Copy the base ID starting with p from the table URL."
    },
    {
      "id": "table_id",
      "label": "NocoDB table ID",
      "placeholder": "mfixture",
      "pattern": "^m[A-Za-z0-9]{1,63}$",
      "help": "Copy the table ID starting with m from the table URL."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"NocoDB","mcp":{"url":"https://app.nocodb.com/mcp","auth":["oauth"]}} as const
