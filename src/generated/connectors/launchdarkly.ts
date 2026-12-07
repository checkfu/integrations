// Generated from catalog/services/launchdarkly.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "LaunchDarkly",
  "mcp": {
    "url": "https://mcp.launchdarkly.com/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with LaunchDarkly",
      "permissions": "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.",
      "discover": "https://mcp.launchdarkly.com/mcp"
    }
  },
  "settings": [
    {
      "id": "host",
      "label": "LaunchDarkly instance",
      "placeholder": "app.launchdarkly.com",
      "help": "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.",
      "host": {
        "suffixes": [
          "app.launchdarkly.com",
          "app.eu.launchdarkly.com",
          "app.launchdarkly.us"
        ]
      }
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"LaunchDarkly","mcp":{"url":"https://mcp.launchdarkly.com/mcp","auth":["oauth"]}} as const
