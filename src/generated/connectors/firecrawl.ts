// Generated from catalog/services/firecrawl.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Firecrawl",
  "mcp": {
    "url": "https://mcp.firecrawl.dev/v2/mcp-oauth",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Firecrawl",
      "permissions": "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan.",
      "discover": "https://mcp.firecrawl.dev/v2/mcp-oauth",
      "registration": "client_id_document"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Firecrawl","mcp":{"url":"https://mcp.firecrawl.dev/v2/mcp-oauth","auth":["oauth"]}} as const
