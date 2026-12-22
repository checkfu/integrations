// Generated from catalog/services/humanless.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Humanless",
  "mcp": {
    "url": "https://api.usehumanless.com/mcp",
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
      "label": "Sign in to Humanless",
      "permissions": "Review the identity and authenticator permissions on the consent screen. Identity read access can expose verification messages from connected email inboxes and SMS numbers.",
      "discover": "https://api.usehumanless.com/mcp",
      "registration": "dynamic"
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Humanless","mcp":{"url":"https://api.usehumanless.com/mcp","auth":["oauth"]}} as const
