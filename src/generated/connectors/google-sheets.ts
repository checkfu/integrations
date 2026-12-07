// Generated from catalog/services/google-sheets.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Google Sheets",
  "mcp": {
    "url": "https://sheetsmcp.googleapis.com/mcp/v1",
    "registration": "preregistered",
    "accepts": [
      {
        "credential": "sign_in"
      }
    ]
  },
  "credentials": {
    "sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in with Google, using your own OAuth client",
      "permissions": "Through the Sheets MCP server, as the person who signs in: read spreadsheet values and structure, write values and formulas, append rows, insert rows or columns, clear ranges, copy a sheet to another spreadsheet and apply batch changes. Google's configuration page asks for four scopes: drive.readonly, drive.file, spreadsheets.readonly and spreadsheets. This sign-in works on the MCP server only.",
      "discover": "https://sheetsmcp.googleapis.com/mcp/v1",
      "registration": "pre_registered",
      "client": {
        "setup": [
          "In Google Cloud, create or choose a project, and enable the Google Sheets API (sheets.googleapis.com) and the Sheets MCP API (sheetsmcp.googleapis.com).",
          "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Sheets MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, spreadsheets.readonly and spreadsheets (each under https://www.googleapis.com/auth/).",
          "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
          "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Google Sheets","mcp":{"url":"https://sheetsmcp.googleapis.com/mcp/v1","auth":["oauth"]}} as const
