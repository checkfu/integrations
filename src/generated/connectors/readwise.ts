// Generated from catalog/services/readwise.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Readwise",
  "mcp": {
    "url": "https://mcp2.readwise.io/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to Readwise",
      "permissions": "Choose the access granted to your Readwise library and Reader documents during consent.",
      "discover": "https://mcp2.readwise.io/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Readwise","mcp":{"url":"https://mcp2.readwise.io/mcp","auth":["oauth"]}} as const
