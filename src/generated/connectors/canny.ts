// Generated from catalog/services/canny.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Canny",
  "mcp": {
    "url": "https://api.canny.io/api/mcp/v1",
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
      "label": "Sign in with Canny",
      "discover": "https://api.canny.io/api/mcp/v1",
      "registration": "dynamic",
      "permissions": "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.",
      "client": {
        "setup": [
          "Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.",
          "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Canny","mcp":{"url":"https://api.canny.io/api/mcp/v1","auth":["oauth"]}} as const
