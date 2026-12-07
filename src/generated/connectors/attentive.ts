// Generated from catalog/services/attentive.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Attentive",
  "mcp": {
    "url": "https://attentive-ui-mcp.attentivemobile.com/mcp",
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
      "label": "Sign in to Attentive MCP",
      "discover": "https://attentive-ui-mcp.attentivemobile.com/mcp",
      "registration": "dynamic",
      "permissions": "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Attentive","mcp":{"url":"https://attentive-ui-mcp.attentivemobile.com/mcp","auth":["oauth"]}} as const
