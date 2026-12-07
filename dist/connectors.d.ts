import { connectors } from "./generated/connectors.js";
import type { CredentialDefinition, CredentialSend, McpSurface, ServiceDefinition, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
export { connectors };
export { fromRegistryEntry } from "./registry-connector.js";
export type { RegistryAuth, RegistryConnector, RegistryTransport } from "./registry-connector.js";
export interface ConnectorDefinition {
    readonly name: string;
    readonly mcp: McpSurface;
    readonly credentials: Readonly<Record<string, CredentialDefinition>>;
    readonly settings?: readonly SettingField[];
}
export type ConnectorId = keyof typeof connectors;
export type ConnectorInput = string | ServiceDefinition | ConnectorDefinition;
export declare function mcpUrl(source: ConnectorInput, settings?: Values): string;
export declare function credentialSend(source: ConnectorInput, credential: string): CredentialSend | undefined;
export declare function credentialHeaders(source: ConnectorInput, credential: string, values: Values): Headers;
/** Refresh failure codes that indicate the host needs a new user authorization. */
export declare const deadGrantErrors: readonly [{
    readonly code: "invalid_grant";
    readonly vendor: "OAuth 2.0";
    readonly source: "https://www.rfc-editor.org/rfc/rfc6749#section-5.2";
}, {
    readonly code: "refresh_token_already_used";
    readonly vendor: "Supabase";
    readonly source: "https://supabase.com/docs/guides/auth/debugging/error-codes";
}, {
    readonly code: "refresh_token_not_found";
    readonly vendor: "Supabase";
    readonly source: "https://supabase.com/docs/guides/auth/debugging/error-codes";
}, {
    readonly code: "session_expired";
    readonly vendor: "Supabase";
    readonly source: "https://supabase.com/docs/guides/auth/debugging/error-codes";
}, {
    readonly code: "session_not_found";
    readonly vendor: "Supabase";
    readonly source: "https://supabase.com/docs/guides/auth/debugging/error-codes";
}, {
    readonly code: "bad_refresh_token";
    readonly vendor: "GitHub";
    readonly source: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps#refreshing-an-access-token-with-a-refresh-token";
}, {
    readonly code: "invalid_refresh_token";
    readonly vendor: "Slack";
    readonly source: "https://docs.slack.dev/reference/methods/oauth.v2.user.access/";
}, {
    readonly code: "token_revoked";
    readonly vendor: "Slack";
    readonly source: "https://docs.slack.dev/reference/methods/oauth.v2.user.access/";
}, {
    readonly code: "TOKEN_EXPIRED";
    readonly vendor: "AWS Sign-In";
    readonly source: "https://github.com/aws/aws-sdk-go-v2/blob/main/service/signin/types/enums.go";
}, {
    readonly code: "USER_CREDENTIALS_CHANGED";
    readonly vendor: "AWS Sign-In";
    readonly source: "https://github.com/aws/aws-sdk-go-v2/blob/main/service/signin/types/enums.go";
}, {
    readonly code: "login_required";
    readonly vendor: "OpenID Connect";
    readonly source: "https://openid.net/specs/openid-connect-core-1_0.html#AuthError";
}];
