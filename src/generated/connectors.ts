// Generated from catalog/services/ by bun run generate.
import type { ConnectorDefinition } from "../connectors.ts"

export const connectors = {
  "linear": {
    "name": "Linear",
    "mcp": {
      "url": "https://mcp.linear.app/mcp",
      "transport": "streamable-http",
      "auth": [
        "oauth",
        "bearer"
      ],
      "oauthDefaultScopes": [
        "read"
      ]
    }
  }
} as const satisfies Readonly<Record<string, ConnectorDefinition>>
