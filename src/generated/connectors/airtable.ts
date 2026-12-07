// Generated from catalog/services/airtable.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Airtable",
  "mcp": {
    "url": "https://mcp.airtable.com/mcp",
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
      "label": "Sign in with Airtable",
      "permissions": "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.",
      "discover": "https://mcp.airtable.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Airtable","mcp":{"url":"https://mcp.airtable.com/mcp","auth":["oauth"]}} as const
