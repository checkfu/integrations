// Generated from catalog/services/zoominfo.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "ZoomInfo",
  "mcp": {
    "url": "https://mcp.zoominfo.com/mcp",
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
      "label": "Sign in to ZoomInfo",
      "permissions": "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements.",
      "discover": "https://mcp.zoominfo.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"ZoomInfo","mcp":{"url":"https://mcp.zoominfo.com/mcp","auth":["oauth"]}} as const
