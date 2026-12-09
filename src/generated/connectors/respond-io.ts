// Generated from catalog/services/respond-io.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Respond.io",
  "mcp": {
    "url": "https://mcp.respond.io/mcp",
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
      "label": "Sign in to Respond.io",
      "permissions": "Authorize one workspace. The hosted server uses the signed-in user's workspace role.",
      "discover": "https://mcp.respond.io/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Respond.io","mcp":{"url":"https://mcp.respond.io/mcp","auth":["oauth"]}} as const
