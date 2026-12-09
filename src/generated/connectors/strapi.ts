// Generated from catalog/services/strapi.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Strapi",
  "mcp": {
    "url": "https://strapi-docs.mcp.kapa.ai/",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "docs_sign_in"
      }
    ]
  },
  "credentials": {
    "docs_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to Strapi Docs MCP",
      "permissions": "Grants access to the hosted documentation search and carries no permission to your Strapi instance.",
      "discover": "https://strapi-docs.mcp.kapa.ai/",
      "registration": "dynamic"
    }
  },
  "settings": [
    {
      "id": "host",
      "label": "Strapi instance host",
      "placeholder": "cms.example.com",
      "help": "Enter the public hostname of your Strapi installation.",
      "host": {
        "owner_named": true
      }
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Strapi","mcp":{"url":"https://strapi-docs.mcp.kapa.ai/","auth":["oauth"]}} as const
