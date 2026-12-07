// Generated from catalog/services/vercel.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Vercel",
  "mcp": {
    "url": "https://mcp.vercel.com",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Vercel",
      "permissions": "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.vercel.com"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Vercel","mcp":{"url":"https://mcp.vercel.com","auth":["oauth"]}} as const
