// Generated from catalog/services/highlevel.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "HighLevel",
  "mcp": {
    "url": "https://services.leadconnectorhq.com/mcp/openai/v2",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to HighLevel MCP",
      "discover": "https://services.leadconnectorhq.com/mcp/openai/v2",
      "registration": "dynamic"
    }
  },
  "settings": [
    {
      "id": "location_id",
      "label": "Sub-account location ID",
      "help": "Find the Location ID in the sub-account's Business Profile settings."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"HighLevel","mcp":{"url":"https://services.leadconnectorhq.com/mcp/openai/v2","auth":["oauth"]}} as const
