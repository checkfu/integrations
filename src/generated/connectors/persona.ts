// Generated from catalog/services/persona.yaml by bun run generate.
import type { ConnectorDefinition } from "../../connectors.js"

export default {
  "name": "Persona",
  "mcp": {
    "url": "https://docs.withpersona.com/_mcp/server",
    "registration": "client_id_document",
    "accepts": []
  },
  "credentials": {}
} as const satisfies ConnectorDefinition

export const preset = {"name":"Persona","mcp":{"url":"https://docs.withpersona.com/_mcp/server","auth":[]}} as const
