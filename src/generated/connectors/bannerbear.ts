// Generated from catalog/services/bannerbear.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Bannerbear",
  "mcp": {
    "url": "https://mcp.bannerbear.com/",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to Bannerbear",
      "permissions": "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting.",
      "discover": "https://mcp.bannerbear.com/",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Bannerbear","mcp":{"url":"https://mcp.bannerbear.com/","auth":["oauth"]}} as const
