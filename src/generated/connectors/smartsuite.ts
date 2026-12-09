// Generated from catalog/services/smartsuite.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "SmartSuite",
  "mcp": {
    "url": "https://app.smartsuite.com/v1/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "mcp_sign_in"
      }
    ]
  },
  "credentials": {
    "mcp_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to SmartSuite MCP",
      "permissions": "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions.",
      "discover": "https://app.smartsuite.com/v1/mcp",
      "registration": "dynamic"
    }
  },
  "settings": [
    {
      "id": "workspace_id",
      "label": "Workspace ID",
      "placeholder": "sv25cxf2",
      "pattern": "^[A-Za-z0-9]{8}$",
      "help": "Copy the eight characters after app.smartsuite.com in the workspace URL."
    },
    {
      "id": "solution_id",
      "label": "Solution ID",
      "pattern": "^[A-Za-z0-9_-]{1,128}$",
      "help": "Copy the solution ID from the workspace URL."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"SmartSuite","mcp":{"url":"https://app.smartsuite.com/v1/mcp","auth":["oauth"]}} as const
