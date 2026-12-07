// Generated from catalog/services/google-calendar.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Google Calendar",
  "mcp": {
    "url": "https://calendarmcp.googleapis.com/mcp/v1",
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
      "permissions": "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.",
      "discover": "https://calendarmcp.googleapis.com/mcp/v1",
      "registration": "pre_registered",
      "client": {
        "setup": [
          "In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.",
          "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).",
          "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
          "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
        ]
      }
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"Google Calendar","mcp":{"url":"https://calendarmcp.googleapis.com/mcp/v1","auth":["oauth"]}} as const
