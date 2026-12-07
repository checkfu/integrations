// Generated from catalog/services/browserless.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Browserless",
  "mcp": {
    "url": "https://mcp.browserless.io/mcp/connector",
    "accepts": [
      {
        "credential": "api_token",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    ]
  },
  "credentials": {
    "api_token": {
      "type": "secret",
      "label": "Browserless API token",
      "permissions": "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.",
      "fields": [
        {
          "id": "token",
          "label": "API token",
          "secret": true,
          "help": "Copy your token from the Browserless account dashboard. Account owners and admins can create or revoke additional tokens under API Keys."
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Browserless","mcp":{"url":"https://mcp.browserless.io/mcp/connector","auth":["bearer"]}} as const
