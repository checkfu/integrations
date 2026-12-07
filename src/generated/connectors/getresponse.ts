// Generated from catalog/services/getresponse.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "GetResponse",
  "mcp": {
    "url": "https://mcp.getresponse.com/",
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
      "label": "Sign in to GetResponse MCP",
      "discover": "https://mcp.getresponse.com/",
      "registration": "dynamic",
      "permissions": "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"GetResponse","mcp":{"url":"https://mcp.getresponse.com/","auth":["oauth"]}} as const
