// Generated from catalog/services/checkr.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Checkr",
  "mcp": {
    "url": "https://mcp.checkr.com/customer/",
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
      "label": "Sign in with Checkr",
      "permissions": "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.",
      "discover": "https://mcp.checkr.com/customer/"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Checkr","mcp":{"url":"https://mcp.checkr.com/customer/","auth":["oauth"]}} as const
