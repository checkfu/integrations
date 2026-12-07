// Generated from catalog/services/workable.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Workable",
  "mcp": {
    "url": "https://mcp.workable.com/mcp",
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
      "label": "Sign in to Workable",
      "discover": "https://mcp.workable.com/mcp",
      "registration": "dynamic",
      "permissions": "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it."
    }
  },
  "settings": [
    {
      "id": "subdomain",
      "label": "Workable account subdomain",
      "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
      "help": "Enter the account label before .workable.com without the scheme, domain, or path."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Workable","mcp":{"url":"https://mcp.workable.com/mcp","auth":["oauth"]}} as const
