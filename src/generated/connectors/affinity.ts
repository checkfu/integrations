// Generated from catalog/services/affinity.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Affinity",
  "mcp": {
    "url": "https://mcp.affinity.co/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "mcp_oauth"
      }
    ]
  },
  "credentials": {
    "mcp_oauth": {
      "type": "oauth_discovered",
      "label": "Affinity account OAuth",
      "discover": "https://mcp.affinity.co/mcp",
      "registration": "client_id_document",
      "permissions": "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.",
      "client": {
        "setup": [
          "Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).",
          "For read-only use, decline write access on the Affinity consent screen."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Affinity","mcp":{"url":"https://mcp.affinity.co/mcp","auth":["oauth"]}} as const
