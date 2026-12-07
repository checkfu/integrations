// Generated from catalog/services/wordpress.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "WordPress.com",
  "mcp": {
    "url": "https://public-api.wordpress.com/wpcom/v2/mcp/v1",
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
      "label": "Sign in with WordPress.com",
      "permissions": "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.",
      "registration": "dynamic",
      "discover": "https://public-api.wordpress.com/wpcom/v2/mcp/v1"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"WordPress.com","mcp":{"url":"https://public-api.wordpress.com/wpcom/v2/mcp/v1","auth":["oauth"]}} as const
