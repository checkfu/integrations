// Generated from catalog/services/typeform.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Typeform",
  "mcp": {
    "url": "https://api.typeform.com/mcp",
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
      "label": "Sign in with Typeform",
      "permissions": "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.",
      "discover": "https://api.typeform.com/mcp",
      "registration": "metadata_document"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Typeform","mcp":{"url":"https://api.typeform.com/mcp","auth":["oauth"]}} as const
