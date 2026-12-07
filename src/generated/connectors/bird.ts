// Generated from catalog/services/bird.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Bird (MessageBird)",
  "mcp": {
    "url": "https://mcp.bird.com",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_login"
      }
    ]
  },
  "credentials": {
    "mcp_login": {
      "type": "oauth_discovered",
      "label": "Sign in to Bird MCP",
      "discover": "https://mcp.bird.com",
      "registration": "dynamic",
      "permissions": "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve."
    }
  },
  "settings": [
    {
      "id": "workspace_id",
      "label": "Bird Engagement workspace ID",
      "pattern": "^[A-Za-z0-9_-]{1,128}$",
      "help": "Enter the workspace ID from the Engagement Platform at app.bird.com."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Bird (MessageBird)","mcp":{"url":"https://mcp.bird.com","auth":["oauth"]}} as const
