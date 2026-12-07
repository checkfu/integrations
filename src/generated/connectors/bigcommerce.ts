// Generated from catalog/services/bigcommerce.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "BigCommerce",
  "mcp": {
    "url": "https://docs.bigcommerce.com/mcp"
  },
  "credentials": {},
  "settings": [
    {
      "id": "store_hash",
      "label": "BigCommerce store hash",
      "pattern": "^[A-Za-z0-9]+$",
      "help": "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"BigCommerce","mcp":{"url":"https://docs.bigcommerce.com/mcp","auth":[]}} as const
