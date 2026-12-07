// Generated from catalog/services/sentry.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Sentry",
  "mcp": {
    "url": "https://mcp.sentry.dev/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Sentry",
      "permissions": "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.",
      "discover": "https://mcp.sentry.dev/mcp"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Sentry","mcp":{"url":"https://mcp.sentry.dev/mcp","auth":["oauth"]}} as const
