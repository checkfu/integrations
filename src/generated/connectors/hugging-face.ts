// Generated from catalog/services/hugging-face.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Hugging Face",
  "mcp": {
    "url": "https://huggingface.co/mcp",
    "accepts": [
      {
        "credential": "hub_token",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    ]
  },
  "credentials": {
    "hub_token": {
      "type": "secret",
      "label": "Hugging Face Hub read token",
      "permissions": "Use a read or fine-grained token limited to the repositories you need.",
      "fields": [
        {
          "id": "token",
          "label": "User access token",
          "secret": true
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Hugging Face","mcp":{"url":"https://huggingface.co/mcp","auth":["bearer"]}} as const
