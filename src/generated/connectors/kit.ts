// Generated from catalog/services/kit.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Kit",
  "mcp": {
    "url": "https://app.kit.com/mcp",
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
      "label": "Sign in to Kit",
      "permissions": "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans.",
      "discover": "https://app.kit.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Kit","mcp":{"url":"https://app.kit.com/mcp","auth":["oauth"]}} as const
