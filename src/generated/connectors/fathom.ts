// Generated from catalog/services/fathom.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Fathom",
  "mcp": {
    "url": "https://api.fathom.ai/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_login"
      }
    ]
  },
  "credentials": {
    "mcp_login": {
      "type": "oauth_discovered",
      "label": "Sign in to Fathom MCP",
      "discover": "https://api.fathom.ai/mcp",
      "registration": "dynamic",
      "permissions": "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Fathom","mcp":{"url":"https://api.fathom.ai/mcp","auth":["oauth"]}} as const
