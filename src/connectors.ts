import { connectors } from "./generated/connectors.js"
import { encodeBase64 } from "./signatures.js"
import { fillCredential, integrationUrl } from "./templates.js"
import type { CredentialDefinition, CredentialSend, McpSurface, ServiceDefinition, SettingField } from "./definition.js"
import type { Values } from "./templates.js"

export { connectors }

export interface ConnectorDefinition {
  readonly name: string
  readonly mcp: McpSurface
  readonly credentials: Readonly<Record<string, CredentialDefinition>>
  readonly settings?: readonly SettingField[]
}

export type ConnectorId = keyof typeof connectors
export type ConnectorInput = string | ServiceDefinition | ConnectorDefinition

function getConnector(source: ConnectorInput): ConnectorDefinition {
  if (typeof source === "string") {
    if (!Object.hasOwn(connectors, source)) throw new Error(`Unknown connector: ${source}`)
    return connectors[source as ConnectorId]
  }
  if ("mcp" in source) return source
  const { credentials, settings, surfaces } = source.reference
  if (surfaces.mcp === undefined) throw new Error(`Service does not describe an MCP address: ${source.id}`)
  return { name: source.name, mcp: surfaces.mcp, credentials, ...(settings === undefined ? {} : { settings }) }
}

export function mcpUrl(source: ConnectorInput, settings: Values = {}): string {
  const connector = getConnector(source)
  return integrationUrl(connector.mcp.url, connector.settings, settings).href
}

export function credentialSend(source: ConnectorInput, credential: string): CredentialSend | undefined {
  const connector = getConnector(source)
  const accepted = connector.mcp.accepts?.find(acceptance => acceptance.credential === credential)
  if (accepted === undefined || !Object.hasOwn(connector.credentials, credential)) {
    throw new Error(`This MCP server does not accept credential: ${credential}`)
  }
  return accepted.send
}

const utf8 = new TextEncoder()

export function credentialHeaders(source: ConnectorInput, credential: string, values: Values): Headers {
  const send = credentialSend(source, credential)
  const headers = new Headers()
  const set = (name: string, value: string) => {
    try {
      headers.set(name, value)
    } catch {
      throw new Error(`Invalid connector header: ${name}`)
    }
  }
  if (send === undefined || "path" in send) return headers
  if ("basic" in send) {
    const username = fillCredential(send.basic.username, values)
    if (username.includes(":")) throw new Error("Basic authentication usernames cannot contain a colon.")
    const password = fillCredential(send.basic.password, values)
    set("authorization", "Basic " + encodeBase64(utf8.encode(username + ":" + password)))
  } else {
    set(send.header, fillCredential(send.value, values))
    for (const [name, template] of Object.entries(send.headers ?? {})) {
      set(name, fillCredential(template, values))
    }
  }
  return headers
}

const supabaseErrors = "https://supabase.com/docs/guides/auth/debugging/error-codes"
const slackErrors = "https://docs.slack.dev/reference/methods/oauth.v2.user.access/"
const awsErrors = "https://github.com/aws/aws-sdk-go-v2/blob/main/service/signin/types/enums.go"

/** Refresh failure codes that indicate the host needs a new user authorization. */
export const deadGrantErrors = [
  { code: "invalid_grant", vendor: "OAuth 2.0", source: "https://www.rfc-editor.org/rfc/rfc6749#section-5.2" },
  { code: "refresh_token_already_used", vendor: "Supabase", source: supabaseErrors },
  { code: "refresh_token_not_found", vendor: "Supabase", source: supabaseErrors },
  { code: "session_expired", vendor: "Supabase", source: supabaseErrors },
  { code: "session_not_found", vendor: "Supabase", source: supabaseErrors },
  { code: "bad_refresh_token", vendor: "GitHub", source: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps#refreshing-an-access-token-with-a-refresh-token" },
  { code: "invalid_refresh_token", vendor: "Slack", source: slackErrors },
  { code: "token_revoked", vendor: "Slack", source: slackErrors },
  { code: "TOKEN_EXPIRED", vendor: "AWS Sign-In", source: awsErrors },
  { code: "USER_CREDENTIALS_CHANGED", vendor: "AWS Sign-In", source: awsErrors },
  { code: "login_required", vendor: "OpenID Connect", source: "https://openid.net/specs/openid-connect-core-1_0.html#AuthError" },
] as const
