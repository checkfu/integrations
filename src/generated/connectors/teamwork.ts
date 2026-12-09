// Generated from catalog/services/teamwork.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Teamwork",
  "mcp": {
    "url": "https://mcp.ai.teamwork.com/project-manager",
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
      "label": "Sign in to Teamwork Project Manager",
      "permissions": "Acts as the signed-in user on Projects. Review the requested permissions before connecting.",
      "discover": "https://mcp.ai.teamwork.com/project-manager",
      "registration": "dynamic"
    }
  },
  "settings": [
    {
      "id": "host",
      "label": "Teamwork site hostname",
      "placeholder": "example.teamwork.com",
      "host": {
        "suffixes": [
          "teamwork.com"
        ]
      },
      "help": "Use the Teamwork hostname of the site that authorized the REST token."
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Teamwork","mcp":{"url":"https://mcp.ai.teamwork.com/project-manager","auth":["oauth"]}} as const
