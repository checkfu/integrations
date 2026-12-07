// Generated from catalog/services/lemlist.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Lemlist",
  "mcp": {
    "url": "https://app.lemlist.com/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      },
      {
        "credential": "api_key",
        "send": {
          "header": "X-API-Key",
          "value": "{api_key}"
        }
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to Lemlist MCP",
      "discover": "https://app.lemlist.com/mcp",
      "registration": "dynamic",
      "client": {
        "setup": [
          "Use a client name other than the reserved Lemlist name."
        ]
      }
    },
    "api_key": {
      "type": "secret",
      "label": "Lemlist API key",
      "fields": [
        {
          "id": "api_key",
          "label": "API key",
          "secret": true
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Lemlist","mcp":{"url":"https://app.lemlist.com/mcp","auth":["oauth"]}} as const
