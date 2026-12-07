// Generated from catalog/services/google-contacts.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Google Contacts",
  "mcp": {
    "url": "https://people.googleapis.com/mcp/v1",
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
      "label": "Sign in with your Google Cloud OAuth client",
      "discover": "https://people.googleapis.com/mcp/v1",
      "registration": "pre_registered",
      "permissions": "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.",
      "client": {
        "setup": [
          "Enable People API and the People MCP server for the project.",
          "Create a web OAuth client and select Use this client for an AI-powered agent.",
          "Register this authorized redirect URI: {redirect_url}",
          "Select the scope https://www.googleapis.com/auth/contacts.readonly."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Google Contacts","mcp":{"url":"https://people.googleapis.com/mcp/v1","auth":["oauth"]}} as const
