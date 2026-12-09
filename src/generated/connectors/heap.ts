// Generated from catalog/services/heap.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Heap",
  "mcp": {
    "url": "https://mcp.heapanalytics.com/mcp",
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
      "label": "Sign in to Heap MCP",
      "discover": "https://mcp.heapanalytics.com/mcp",
      "registration": "dynamic",
      "permissions": "Heap MCP is in Early Access. A Heap Admin must sign its Beta Agreement, and the user needs MCP Read Access and access to the chosen project. The connection can search event, property, and segment definitions and run analyses within the user's existing Heap permissions."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Heap","mcp":{"url":"https://mcp.heapanalytics.com/mcp","auth":["oauth"]}} as const
