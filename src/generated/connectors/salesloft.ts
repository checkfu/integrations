// Generated from catalog/services/salesloft.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Salesloft",
  "mcp": {
    "url": "https://mcp.salesloft.com/sse",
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
      "label": "Sign in to Salesloft MCP",
      "permissions": "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.",
      "discover": "https://mcp.salesloft.com/sse",
      "registration": "dynamic",
      "client": {
        "setup": [
          "Use a Salesloft team with an Agent package and have a team admin enable the MCP server.",
          "Sign in with your Salesloft user and review the requested permissions."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Salesloft","mcp":{"url":"https://mcp.salesloft.com/sse","auth":["oauth"]}} as const
