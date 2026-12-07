// Generated from catalog/services/google-cloud-storage.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Google Cloud Storage",
  "mcp": {
    "url": "https://storage.googleapis.com/storage/mcp",
    "registration": "preregistered",
    "accepts": [
      {
        "credential": "mcp_login"
      }
    ]
  },
  "credentials": {
    "mcp_login": {
      "type": "oauth_discovered",
      "label": "Sign in to Cloud Storage MCP",
      "discover": "https://storage.googleapis.com/storage/mcp",
      "registration": "preregistered",
      "permissions": "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.",
      "client": {
        "setup": [
          "Create a Google OAuth client for the MCP host.",
          "Register the MCP host callback in that client: {redirect_url}"
        ]
      }
    }
  },
  "settings": [
    {
      "id": "bucket",
      "label": "Cloud Storage bucket name",
      "pattern": "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$",
      "help": "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Google Cloud Storage","mcp":{"url":"https://storage.googleapis.com/storage/mcp","auth":["oauth"]}} as const
