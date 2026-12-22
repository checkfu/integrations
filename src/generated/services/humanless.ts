// Generated from catalog/services/humanless.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "humanless",
  "name": "Humanless",
  "reference": {
    "domain": "usehumanless.com",
    "categories": [
      "email",
      "communications"
    ],
    "credentials": {
      "sign_in": {
        "type": "oauth_discovered",
        "label": "Sign in to Humanless",
        "permissions": "Review the identity and authenticator permissions on the consent screen. Identity read access can expose verification messages from connected email inboxes and SMS numbers.",
        "discover": "https://api.usehumanless.com/mcp",
        "registration": "dynamic"
      }
    },
    "surfaces": {
      "mcp": {
        "url": "https://api.usehumanless.com/mcp",
        "registration": "dynamic",
        "accepts": [
          {
            "credential": "sign_in"
          }
        ]
      }
    },
    "sources": {
      "mcp": {
        "read": "2026-12-22",
        "from": [
          "https://usehumanless.com/docs/mcp",
          "https://api.usehumanless.com/.well-known/oauth-protected-resource/mcp",
          "https://api.usehumanless.com/.well-known/oauth-authorization-server"
        ]
      }
    },
    "gaps": [
      {
        "surface": "mcp",
        "needs": "mcp.owner_oauth_tool_listing",
        "detail": "The issuer advertises dynamic registration and S256. Verify consent and tool listing with a Humanless account."
      }
    ]
  }
} as const satisfies ServiceDefinition
