// Generated from catalog/services/beehiiv.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Beehiiv",
  "mcp": {
    "url": "https://developers.beehiiv.com/_mcp/server",
    "registration": "client_id_document",
    "accepts": [
      {
        "credential": "docs_oauth"
      }
    ]
  },
  "credentials": {
    "docs_oauth": {
      "type": "oauth_discovered",
      "label": "Connect to Beehiiv developer documentation",
      "discover": "https://developers.beehiiv.com/_mcp/server",
      "registration": "client_id_document",
      "permissions": "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate."
    }
  },
  "settings": [
    {
      "id": "publication_id",
      "label": "Beehiiv publication ID",
      "placeholder": "pub_00000000-0000-4000-8000-000000000000",
      "pattern": "^pub_[0-9A-Fa-f-]+$",
      "help": "Use the prefixed publication ID for the publication that the key is scoped to."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Beehiiv","mcp":{"url":"https://developers.beehiiv.com/_mcp/server","auth":["oauth"]}} as const
