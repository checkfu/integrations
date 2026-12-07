// Generated from catalog/services/google-slides.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Google Slides",
  "mcp": {
    "url": "https://slidesmcp.googleapis.com/mcp/v1self",
    "registration": "preregistered",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to Slides MCP with your own OAuth client",
      "discover": "https://slidesmcp.googleapis.com/mcp/v1self",
      "registration": "pre_registered",
      "permissions": "Select the presentations.readonly scope for read-only access.",
      "client": {
        "setup": [
          "Enable the Google Slides MCP server and configure the OAuth consent screen.",
          "Create a Web application client with this authorized redirect URI: {redirect_url}",
          "Select Use this client for an AI-powered agent and copy the client ID and secret."
        ]
      }
    }
  },
  "settings": [
    {
      "id": "presentation_id",
      "label": "Google Slides presentation ID"
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Google Slides","mcp":{"url":"https://slidesmcp.googleapis.com/mcp/v1self","auth":["oauth"]}} as const
