// Generated from catalog/services/clerk.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Clerk",
  "mcp": {
    "url": "https://mcp.clerk.com/mcp",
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
      "label": "Sign in with Clerk",
      "permissions": "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.clerk.com/mcp"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Clerk","mcp":{"url":"https://mcp.clerk.com/mcp","auth":["oauth"]}} as const
