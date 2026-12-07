// Generated from catalog/services/google-tasks.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Google Tasks",
  "mcp": {
    "url": "https://tasksmcp.googleapis.com/mcp/v1",
    "registration": "preregistered",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with your Google Cloud OAuth client",
      "permissions": "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.",
      "discover": "https://tasksmcp.googleapis.com/mcp/v1",
      "registration": "pre_registered",
      "client": {
        "setup": [
          "In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.",
          "Select Web application as the application type and enter a name.",
          "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}",
          "Check that \"Use this client for an AI-powered agent\" is selected.",
          "Choose Create and copy the client ID and client secret into the boxes below."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Google Tasks","mcp":{"url":"https://tasksmcp.googleapis.com/mcp/v1","auth":["oauth"]}} as const
