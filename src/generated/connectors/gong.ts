// Generated from catalog/services/gong.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Gong",
  "mcp": {
    "url": "https://mcp.gong.io/mcp",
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
      "label": "Sign in with Gong",
      "permissions": "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.",
      "discover": "https://mcp.gong.io/mcp"
    }
  },
  "settings": [
    {
      "id": "host",
      "label": "Gong API host",
      "placeholder": "company-17.api.gong.io",
      "help": "The host of your company's API base address, shown in Gong at https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB (a technical administrator can open it). If the base URL is https://company-17.api.gong.io, enter company-17.api.gong.io.",
      "host": {
        "suffixes": [
          "api.gong.io"
        ]
      }
    }
  ]
} as const satisfies ConnectorDefinition

export const preset = {"name":"Gong","mcp":{"url":"https://mcp.gong.io/mcp","auth":["oauth"]}} as const
