// Generated from catalog/services/signnow.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "SignNow",
  "mcp": {
    "url": "https://mcp-server.signnow.com/mcp",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to SignNow MCP",
      "permissions": "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting.",
      "discover": "https://mcp-server.signnow.com/mcp",
      "registration": "client_id_document"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"SignNow","mcp":{"url":"https://mcp-server.signnow.com/mcp","auth":["oauth"]}} as const
