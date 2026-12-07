// Generated from catalog/services/pipedrive.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Pipedrive",
  "mcp": {
    "url": "https://mcp.pipedrive.ai/mcp",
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
      "label": "Sign in to Pipedrive",
      "discover": "https://mcp.pipedrive.ai/mcp",
      "permissions": "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive."
    }
  },
  "settings": [
    {
      "id": "company",
      "label": "Pipedrive company domain",
      "placeholder": "mycompany",
      "help": "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.",
      "pattern": "^[A-Za-z0-9-]+$"
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Pipedrive","mcp":{"url":"https://mcp.pipedrive.ai/mcp","auth":["oauth"]}} as const
