// Generated from catalog/services/jotform.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Jotform",
  "mcp": {
    "url": "https://mcp.jotform.com",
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
      "label": "Sign in with Jotform",
      "permissions": "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.",
      "discover": "https://mcp.jotform.com"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Jotform","mcp":{"url":"https://mcp.jotform.com","auth":["oauth"]}} as const
