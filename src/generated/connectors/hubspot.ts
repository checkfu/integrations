// Generated from catalog/services/hubspot.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "HubSpot",
  "mcp": {
    "url": "https://mcp.hubspot.com",
    "registration": "preregistered",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with your HubSpot MCP connector",
      "permissions": "What the signed-in person can already see and change in HubSpot, narrowed to the permissions they grant on HubSpot's consent screen. This entry uses it for the MCP server only.",
      "discover": "https://mcp.hubspot.com",
      "client": {
        "setup": [
          "In your HubSpot account, open Development, then MCP Connectors in the left sidebar, and choose Create MCP connector.",
          "Enter a name for the connector and, as its Redirect URL, this address: {redirect_url}",
          "Choose Create. HubSpot then shows the connector's details page.",
          "Copy the Client ID and Client secret from that page into the boxes below.",
          "While signing in, select the HubSpot account to connect and the permissions to grant."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"HubSpot","mcp":{"url":"https://mcp.hubspot.com","auth":["oauth"]}} as const
