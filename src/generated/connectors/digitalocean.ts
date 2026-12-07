// Generated from catalog/services/digitalocean.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "DigitalOcean",
  "mcp": {
    "url": "https://mcp.digitalocean.com/mcp",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "token",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    ]
  },
  "credentials": {
    "token": {
      "type": "secret",
      "label": "Personal access token",
      "permissions": "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.",
      "fields": [
        {
          "id": "token",
          "label": "Personal access token",
          "secret": true
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"DigitalOcean","mcp":{"url":"https://mcp.digitalocean.com/mcp","auth":["bearer"]}} as const
