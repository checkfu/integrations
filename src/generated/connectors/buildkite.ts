// Generated from catalog/services/buildkite.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Buildkite",
  "mcp": {
    "url": "https://mcp.buildkite.com/direct",
    "accepts": [
      {
        "credential": "rest_read_token",
        "send": {
          "header": "Authorization",
          "value": "Bearer {token}"
        }
      }
    ]
  },
  "credentials": {
    "rest_read_token": {
      "type": "secret",
      "label": "Buildkite scoped API access token",
      "permissions": "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.",
      "fields": [
        {
          "id": "token",
          "label": "Buildkite API access token",
          "secret": true,
          "help": "In Personal Settings, open API Access Tokens, create a token, select the intended organization and choose Read User and Read Pipelines."
        }
      ]
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Buildkite","mcp":{"url":"https://mcp.buildkite.com/direct","auth":["bearer"]}} as const
