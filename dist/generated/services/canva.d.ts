declare const _default: {
    readonly format: 1;
    readonly id: "canva";
    readonly name: "Canva";
    readonly reference: {
        readonly domain: "canva.com";
        readonly categories: readonly ["design"];
        readonly credentials: {
            readonly connect_app: {
                readonly type: "oauth";
                readonly label: "Canva Connect app";
                readonly permissions: "Authorize the app with profile:read to read the selected user's Canva identity and profile. The user approves the scopes assigned to the app.";
                readonly authorization_url: "https://www.canva.com/api/oauth/authorize";
                readonly token_url: "https://api.canva.com/rest/v1/oauth/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["profile:read"];
                readonly client: {
                    readonly setup: readonly ["In the Canva Developer Portal, create an app with REST APIs enabled and grant Profile read.", "In the app's Outside Canva settings, add {redirect_url} to Redirect URLs and copy the app credentials."];
                };
            };
            readonly assistant_app: {
                readonly type: "oauth_discovered";
                readonly label: "Canva MCP app";
                readonly discover: "https://api.canva.com/connect/v1/mcp";
                readonly registration: "preregistered";
                readonly permissions: "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.";
                readonly client: {
                    readonly setup: readonly ["In the Canva Developer Portal, create an app with Canva MCP enabled.", "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.canva.dev/docs/apps/rest-apis/reference/users/users-profile/";
                readonly base_url: "https://api.canva.com/rest";
                readonly accepts: readonly [{
                    readonly credential: "connect_app";
                }];
                readonly check: {
                    readonly request: "GET /v1/users/me";
                    readonly account: "{team_user.user_id}";
                    readonly response_fields: readonly ["team_user.user_id", "team_user.team_id"];
                };
                readonly actions: readonly [{
                    readonly name: "read_current_profile";
                    readonly request: "GET /v1/users/me/profile";
                    readonly summary: "Read the display name of the authorized Canva user.";
                }];
            };
            readonly mcp: {
                readonly url: "https://api.canva.com/connect/v1/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "assistant_app";
                }];
            };
        };
        readonly sources: {
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.canva.dev/docs/apps/rest-apis/authentication/", "https://www.canva.dev/docs/apps/rest-apis/reference/authentication/generate-access-token/"];
                readonly quote: "the OAuth authorization code flow with Proof Key for Code Exchange";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.canva.dev/docs/apps/rest-apis/reference/users/", "https://www.canva.dev/docs/apps/rest-apis/reference/users/users-profile/", "https://www.canva.dev/sources/connect/api/latest/api.yml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.canva.dev/docs/apps/mcp/access/", "https://www.canva.dev/docs/apps/quickstart/", "https://api.canva.com/.well-known/oauth-protected-resource/connect/v1/mcp", "https://www.canva.com/.well-known/oauth-authorization-server"];
                readonly quote: "The app's credentials give you a client ID and client secret";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.canva_owner_profile_scope_receipt";
            readonly detail: "The reference includes a broad OpenAPI document with writes. The catalog exposes the two documented profile reads. Owner app setup, user consent and an authenticated read remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.canva_preregistered_owner_app";
            readonly detail: "Public resource metadata identifies the Canva issuer and S256. It advertises neither dynamic registration nor client metadata documents. A Canva MCP app registration, redirect and authenticated owner tool call remain pending.";
        }];
    };
};
export default _default;
