// Generated from catalog/services/contentful.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Contentful",
  "mcp": {
    "url": "https://mcp.contentful.com/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Contentful",
      "permissions": "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.",
      "discover": "https://mcp.contentful.com/mcp"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Contentful","mcp":{"url":"https://mcp.contentful.com/mcp","auth":["oauth"]}} as const
