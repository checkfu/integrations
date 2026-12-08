import { mcpAuthorization } from "./generated/mcp-authorization.js"

export interface McpAuthorization {
  readonly issuer: string
  readonly authorizationUrl: string
  readonly servers: readonly string[]
  readonly params: Readonly<Record<string, string>>
}

const options: readonly McpAuthorization[] = mcpAuthorization

/** Additive browser authorization parameters for the exact curated MCP and discovered OAuth addresses. */
export function mcpAuthorizationOptions(
  server: string,
  issuer: string,
  authorizationUrl: string,
): Readonly<Record<string, string>> | undefined {
  const serverUrl = URL.parse(server)?.href
  const issuerUrl = URL.parse(issuer)?.href
  const endpoint = URL.parse(authorizationUrl)?.href
  const match = options.find(
    option =>
      option.issuer === issuerUrl &&
      option.authorizationUrl === endpoint &&
      serverUrl !== undefined &&
      option.servers.includes(serverUrl),
  )
  return match === undefined ? undefined : { ...match.params }
}
