declare const _default: {
    readonly format: 1;
    readonly id: "airbyte";
    readonly name: "Airbyte";
    readonly reference: {
        readonly domain: "airbyte.com";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Airbyte Cloud workspace UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$";
            readonly help: "Use the UUID of the existing workspace you want to check.";
        }];
        readonly credentials: {
            readonly cloud_application: {
                readonly type: "client_credentials";
                readonly label: "Airbyte Cloud application";
                readonly token_url: "https://api.airbyte.com/v1/applications/token";
                readonly permissions: "The short-lived API token acts with the application's owner permissions. Use a dedicated application for a Workspace Reader where Airbyte Cloud RBAC is available. The check reads only the configured workspace and uses its workspace UUID as the receipt.";
                readonly client: {
                    readonly setup: readonly ["In Airbyte Cloud, open Settings, Account, and Applications to create an application for the intended workspace.", "Obtain a short-lived access token with Airbyte's documented JSON application token request. Tokens expire after 900 seconds."];
                };
            };
            readonly knowledge_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Connect to Airbyte's documentation MCP";
                readonly discover: "https://airbyte.mcp.kapa.ai/";
                readonly registration: "dynamic";
                readonly permissions: "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://reference.airbyte.com/reference/getworkspace";
                readonly base_url: "https://api.airbyte.com/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "cloud_application";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /workspaces/{workspace_id}";
                    readonly account: "{workspaceId}";
                    readonly response_fields: readonly ["workspaceId", "name", "dataResidency"];
                };
            };
            readonly mcp: {
                readonly url: "https://airbyte.mcp.kapa.ai/";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "knowledge_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.airbyte.com/platform/using-airbyte/configuring-api-access", "https://reference.airbyte.com/reference/createaccesstoken.md", "https://docs.airbyte.com/developers/api-documentation"];
                readonly quote: "Access tokens expire in 15 minutes.";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.airbyte.com/platform/access-management/rbac", "https://docs.airbyte.com/platform/access-management/manage-users"];
                readonly quote: "In a workspace role, Airbyte scopes permissions to that specific workspace.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://reference.airbyte.com/reference/getworkspace.md", "https://reference.airbyte.com/reference/getting-started"];
                readonly quote: "Get a Workspace by the id in the path.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.airbyte.com/platform/airbyte-knowledge-mcp", "https://airbyte.mcp.kapa.ai/.well-known/oauth-protected-resource", "https://mcp.kapa.ai/.well-known/oauth-authorization-server/auth/public"];
                readonly quote: "https://mcp.kapa.ai/auth/public/register";
            };
            readonly operational_mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.airbyte.com/platform/airbyte-mcp/install", "https://docs.airbyte.com/platform/airbyte-mcp/self-managed", "https://docs.airbyte.com/platform/context-layer/manage-access"];
                readonly quote: "https://mcp.airbyte.com/mcp?read-only=true";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.airbyte.com/release_notes/self-managed/v-1.5", "https://reference.airbyte.com/reference/getworkspace.md"];
                readonly quote: "Use the Airbyte API to view and change email and webhook notification settings in your workspace.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.airbyte_cloud_owner_read_and_response_projection";
            readonly detail: "The selected-workspace route returned 401 for an anonymous request with a synthetic UUID. The official response schema includes notification callback URLs that can contain secrets. The credential check reads the workspace UUID as its receipt. A named action requires a response projection that excludes callback URLs. An owner-authorized Cloud response and self-managed API auth remain unverified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.airbyte_json_application_exchange";
            readonly detail: "Airbyte Cloud issues 900-second bearer tokens through its JSON application token route. The guide uses grant-type, while the token OpenAPI schema requires grant_type and declares a grant-type property. The request planner accepts an already issued token. Automated issuance and the exact grant field remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.airbyte_knowledge_consent_and_cloud_permissions";
            readonly detail: "Airbyte's Knowledge server returned 401 and published resource-bound Kapa metadata for Dynamic Client Registration and S256. Actual registration, consent, and tool access remain unverified. The Cloud operations MCP is separate. Its read-only mode can still read underlying source and destination data when an admin enables agent access. That variant and the separate self-managed Core server remain outside the catalog MCP preset.";
        }, {
            readonly surface: "events";
            readonly needs: "events.airbyte_workspace_notification_proof";
            readonly detail: "Airbyte documents workspace email and webhook settings for sync failures and other notifications. A vendor-signed fixture and a receiver-owned subscription or cleanup lifecycle remain unverified.";
        }];
    };
};
export default _default;
