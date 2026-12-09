// Generated from catalog/services/upstash.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Upstash",
  "mcp": {
    "url": "https://mcp.upstash.com/mcp",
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
      "label": "Sign in to Upstash",
      "permissions": "Choose a read-only grant and the intended account or team during consent.",
      "discover": "https://mcp.upstash.com/mcp",
      "registration": "dynamic"
    }
  },
  "settings": [
    {
      "id": "endpoint",
      "label": "Upstash Redis REST hostname",
      "host": {
        "suffixes": [
          "upstash.io"
        ]
      },
      "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.upstash\\.io$",
      "placeholder": "fixture.upstash.io",
      "help": "Copy the hostname alone from your database's HTTPS REST endpoint."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Upstash","mcp":{"url":"https://mcp.upstash.com/mcp","auth":["oauth"]}} as const
