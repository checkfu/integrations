declare const _default: {
    readonly format: 1;
    readonly id: "supabase";
    readonly name: "Supabase";
    readonly reference: {
        readonly domain: "supabase.com";
        readonly categories: readonly ["databases"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.supabase.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.supabase.com/api/v1-json";
                readonly document_operations: readonly ["v1_get_profile"];
                readonly base_url: "https://api.supabase.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "own_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/organizations";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Supabase";
                readonly permissions: "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.supabase.com/mcp";
                readonly registration: "dynamic";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly placeholder: "sbp_...";
                    readonly help: "Create one on the access tokens page of the Supabase dashboard.";
                }];
            };
            readonly own_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Supabase OAuth app";
                readonly permissions: "Access to the Supabase Management API as the person who signs in, within the scopes chosen when the OAuth app was created. Revoking access ends the app's tokens.";
                readonly authorization_url: "https://api.supabase.com/v1/oauth/authorize";
                readonly token_url: "https://api.supabase.com/v1/oauth/token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In the Supabase dashboard, open your organization's settings and its OAuth Apps tab.", "Choose Add application, fill in the details and choose the scopes the app needs.", "Enter this as the redirect URI: {redirect_url}", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://supabase.com", "https://supabase.com/brand"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://supabase.com/docs/guides/ai-tools/mcp", "https://supabase.com/docs/guides/integrations/build-a-supabase-oauth-integration", "https://supabase.com/docs/reference/api/introduction"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://supabase.com/docs/guides/ai-tools/mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://supabase.com/docs/reference/api/introduction", "https://api.supabase.com/api/v1-json"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://supabase.com/docs/guides/database/webhooks"];
            };
        };
    };
};
export default _default;
