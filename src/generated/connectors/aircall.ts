// Generated from catalog/services/aircall.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Aircall",
  "mcp": {
    "url": "https://mcp.aircall.io/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "mcp_beta_oauth"
      }
    ]
  },
  "credentials": {
    "mcp_beta_oauth": {
      "type": "oauth_discovered",
      "label": "Sign in to Aircall MCP (beta)",
      "discover": "https://mcp.aircall.io/mcp",
      "registration": "client_id_document",
      "permissions": "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Aircall","mcp":{"url":"https://mcp.aircall.io/mcp","auth":["oauth"]}} as const
