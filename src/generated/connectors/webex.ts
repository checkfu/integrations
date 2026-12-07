// Generated from catalog/services/webex.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Webex",
  "mcp": {
    "url": "https://mcp.webexapis.com/mcp/webex-messaging",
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
      "label": "Sign in to Webex Messaging MCP",
      "permissions": "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.",
      "discover": "https://mcp.webexapis.com/mcp/webex-messaging",
      "registration": "preregistered",
      "client": {
        "setup": [
          "Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Webex","mcp":{"url":"https://mcp.webexapis.com/mcp/webex-messaging","auth":["oauth"]}} as const
