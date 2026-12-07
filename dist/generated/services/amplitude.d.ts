declare const _default: {
    readonly format: 1;
    readonly id: "amplitude";
    readonly name: "Amplitude";
    readonly reference: {
        readonly domain: "amplitude.com";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Amplitude data region";
            readonly help: "Select the data residency of the organization that granted access.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "developer-api.amplitude.com";
                    readonly mcp: "mcp.amplitude.com";
                };
                readonly surfaces: readonly ["api", "mcp"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "developer-api.eu.amplitude.com";
                    readonly mcp: "mcp.eu.amplitude.com";
                };
                readonly surfaces: readonly ["api", "mcp"];
            }];
        }];
        readonly credentials: {
            readonly developer_token: {
                readonly type: "secret";
                readonly label: "Amplitude Developer API token";
                readonly permissions: "Use a Personal Access Token with projects:read. The check reads the credential's organization and granted scope metadata. The response also contains the authenticated principal's login ID.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Developer API token";
                    readonly secret: true;
                    readonly help: "Paste the raw Personal Access Token beginning with amp_ for the correct organization. Leave out the Bearer and PAT= prefixes.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Amplitude MCP";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}";
                readonly url: "https://amplitude.com/docs/apis/developer/projects/get-authenticated-context";
                readonly accepts: readonly [{
                    readonly credential: "developer_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer PAT={token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/context";
                    readonly account: "{data.org.id}";
                    readonly expect: {
                        readonly "data.principal.auth_type": "pat";
                    };
                    readonly response_fields: readonly ["data.org.id", "data.principal.auth_type", "data.principal.scopes"];
                };
            };
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://amplitude.com/docs/apis/developer", "https://amplitude.com/docs/apis/developer/projects/get-authenticated-context", "https://www.amplitude.com/docs/developers/cli/authentication"];
                readonly quote: "normalizes it to";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://amplitude.com/docs/amplitude-ai/amplitude-mcp/other-clients", "https://amplitude.com/docs/amplitude-ai/amplitude-mcp/service-accounts", "https://mcp.amplitude.com/.well-known/oauth-protected-resource/mcp", "https://mcp.amplitude.com/.well-known/oauth-authorization-server", "https://mcp.eu.amplitude.com/.well-known/oauth-protected-resource/mcp", "https://mcp.eu.amplitude.com/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.amplitude_owner_context_and_openapi_projection";
            readonly detail: "Both regional Developer API context endpoints returned 401 without a token. The bounded check projects the organization ID from the documented response. A positive token receipt is pending. The full Developer API includes write scopes and no OpenAPI import is qualified here.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.amplitude_account_consent";
            readonly detail: "Both regional endpoints returned 401 and disclosed resource-bound authorization metadata with client ID metadata-document support. Browser consent and authenticated tool access remain unverified. The separate Amplitude documentation server can answer anonymously.";
        }];
    };
};
export default _default;
