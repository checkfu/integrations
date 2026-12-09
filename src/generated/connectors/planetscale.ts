// Generated from catalog/services/planetscale.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "PlanetScale",
  "mcp": {
    "url": "https://mcp.pscale.dev/mcp/planetscale-insights-only",
    "registration": "dynamic",
    "accepts": [
      {
        "credential": "insights_sign_in"
      }
    ]
  },
  "credentials": {
    "insights_sign_in": {
      "type": "oauth_discovered",
      "label": "Sign in to PlanetScale Insights",
      "discover": "https://mcp.pscale.dev/mcp/planetscale-insights-only",
      "registration": "dynamic",
      "permissions": "Sign in to PlanetScale and grant access only to the organizations, databases, and branches needed for Insights or schema recommendations. A member can grant only what their role allows. Insights can reveal database metadata and query patterns."
    }
  }
} as const satisfies ConnectorDefinition

export const preset = {"name":"PlanetScale","mcp":{"url":"https://mcp.pscale.dev/mcp/planetscale-insights-only","auth":["oauth"]}} as const
