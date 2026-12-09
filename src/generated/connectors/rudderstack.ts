// Generated from catalog/services/rudderstack.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "RudderStack",
  "mcp": {
    "url": "https://mcp.rudderstack.com/mcp",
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
      "label": "Sign in to RudderStack",
      "permissions": "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work.",
      "discover": "https://mcp.rudderstack.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"RudderStack","mcp":{"url":"https://mcp.rudderstack.com/mcp","auth":["oauth"]}} as const
