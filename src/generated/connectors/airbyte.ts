// Generated from catalog/services/airbyte.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Airbyte",
  "mcp": {
    "url": "https://airbyte.mcp.kapa.ai/",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "knowledge_oauth"
      }
    ]
  },
  "credentials": {
    "knowledge_oauth": {
      "type": "oauth_discovered",
      "label": "Connect to Airbyte's documentation MCP",
      "discover": "https://airbyte.mcp.kapa.ai/",
      "registration": "dynamic",
      "permissions": "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials."
    }
  },
  "settings": [
    {
      "id": "workspace_id",
      "label": "Airbyte Cloud workspace UUID",
      "placeholder": "00000000-0000-4000-8000-000000000000",
      "pattern": "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
      "help": "Use the UUID of the existing workspace you want to check."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Airbyte","mcp":{"url":"https://airbyte.mcp.kapa.ai/","auth":["oauth"]}} as const
