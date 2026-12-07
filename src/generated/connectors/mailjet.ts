// Generated from catalog/services/mailjet.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Mailjet",
  "mcp": {
    "url": "https://dev.mailjet.com/mcp"
  },
  "credentials": {},
  "settings": [
    {
      "id": "region",
      "label": "Mailjet API environment",
      "help": "Choose US architecture if Mailjet provisioned your account there.",
      "default": "standard",
      "choices": [
        {
          "value": "standard",
          "label": "Standard",
          "hosts": {
            "api": "api.mailjet.com"
          }
        },
        {
          "value": "us",
          "label": "US architecture",
          "hosts": {
            "api": "api.us.mailjet.com"
          }
        }
      ]
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Mailjet","mcp":{"url":"https://dev.mailjet.com/mcp","auth":[]}} as const
