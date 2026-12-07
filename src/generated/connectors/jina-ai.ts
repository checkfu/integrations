// Generated from catalog/services/jina-ai.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Jina AI",
  "mcp": {
    "url": "https://mcp.jina.ai/v1",
    "accepts": [
      {
        "credential": "api_key",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    ]
  },
  "credentials": {
    "api_key": {
      "type": "secret",
      "label": "Jina AI API key",
      "fields": [
        {
          "id": "token",
          "label": "API key",
          "secret": true
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Jina AI","mcp":{"url":"https://mcp.jina.ai/v1","auth":["bearer"]}} as const
