// Generated from catalog/services/smartsheet.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Smartsheet",
  "mcp": {
    "url": "https://mcp.smartsheet.com",
    "accepts": [
      {
        "credential": "api_token",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    ]
  },
  "credentials": {
    "api_token": {
      "type": "secret",
      "label": "Smartsheet API access token",
      "permissions": "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.",
      "fields": [
        {
          "id": "token",
          "label": "API access token",
          "secret": true,
          "help": "Generate it in Smartsheet as described at https://help.smartsheet.com/articles/2482389-generate-API-key"
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Smartsheet","mcp":{"url":"https://mcp.smartsheet.com","auth":["bearer"]}} as const
