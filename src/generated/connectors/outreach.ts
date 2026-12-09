// Generated from catalog/services/outreach.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Outreach",
  "mcp": {
    "url": "https://api.outreach.io/mcp",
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
      "label": "Sign in to Outreach",
      "permissions": "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.",
      "discover": "https://api.outreach.io/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Outreach","mcp":{"url":"https://api.outreach.io/mcp","auth":["oauth"]}} as const
