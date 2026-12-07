// Generated from catalog/services/dropbox.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Dropbox",
  "mcp": {
    "url": "https://mcp.dropbox.com/mcp",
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
      "label": "Sign in with Dropbox",
      "permissions": "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.",
      "discover": "https://mcp.dropbox.com/mcp",
      "token_url": "https://api.dropboxapi.com/oauth2/token",
      "client": {
        "setup": [
          "In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.",
          "Enable the file, sharing, account and file request permissions.",
          "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}",
          "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Dropbox","mcp":{"url":"https://mcp.dropbox.com/mcp","auth":["oauth"]}} as const
