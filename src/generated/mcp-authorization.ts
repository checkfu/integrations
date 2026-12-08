// Generated from catalog/oauth-authorization.yaml by bun run generate.
import type { McpAuthorization } from "../mcp-authorization.js"

export const mcpAuthorization = [
  {
    "issuer": "https://accounts.google.com/",
    "authorizationUrl": "https://accounts.google.com/o/oauth2/v2/auth",
    "servers": [
      "https://calendarmcp.googleapis.com/mcp/v1",
      "https://chatmcp.googleapis.com/mcp/v1",
      "https://pubsub.googleapis.com/mcp",
      "https://storage.googleapis.com/storage/mcp",
      "https://people.googleapis.com/mcp/v1",
      "https://docsmcp.googleapis.com/mcp/v1",
      "https://drivemcp.googleapis.com/mcp/v1",
      "https://sheetsmcp.googleapis.com/mcp/v1",
      "https://slidesmcp.googleapis.com/mcp/v1self",
      "https://tasksmcp.googleapis.com/mcp/v1"
    ],
    "params": {
      "access_type": "offline"
    }
  }
] as const satisfies readonly McpAuthorization[]
