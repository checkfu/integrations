// Generated from catalog/services/phantombuster.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "PhantomBuster",
  "mcp": {
    "url": "https://mcp.phantombuster.com",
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
      "label": "PhantomBuster MCP OAuth",
      "discover": "https://mcp.phantombuster.com",
      "registration": "client_id_document",
      "permissions": "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"PhantomBuster","mcp":{"url":"https://mcp.phantombuster.com","auth":["oauth"]}} as const
