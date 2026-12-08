// Generated from catalog/services/canva.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Canva",
  "mcp": {
    "url": "https://api.canva.com/connect/v1/mcp",
    "registration": "preregistered",
    "accepts": [
      {
        "credential": "assistant_app"
      }
    ]
  },
  "credentials": {
    "assistant_app": {
      "type": "oauth_discovered",
      "label": "Canva MCP app",
      "discover": "https://api.canva.com/connect/v1/mcp",
      "registration": "preregistered",
      "permissions": "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.",
      "client": {
        "setup": [
          "In the Canva Developer Portal, create an app with Canva MCP enabled.",
          "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Canva","mcp":{"url":"https://api.canva.com/connect/v1/mcp","auth":["oauth"]}} as const
