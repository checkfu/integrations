// Generated from catalog/services/mailerlite.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "MailerLite",
  "mcp": {
    "url": "https://mcp.mailerlite.com/mcp",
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
      "label": "Sign in to MailerLite",
      "permissions": "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access.",
      "discover": "https://mcp.mailerlite.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"MailerLite","mcp":{"url":"https://mcp.mailerlite.com/mcp","auth":["oauth"]}} as const
