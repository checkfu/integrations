declare const _default: {
    readonly format: 1;
    readonly id: "gamma";
    readonly name: "Gamma";
    readonly reference: {
        readonly domain: "gamma.app";
        readonly categories: readonly ["design", "documents", "productivity"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Gamma API key";
                readonly permissions: "Uses the issuing user's access in the selected workspace. API keys are available on all plans, including Free, subject to workspace admin policy. The identity check is credit-free. Generation, edits, and image generation can spend the key owner's credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In Gamma, open Settings, then Personal, then My API keys. Select Create API key and copy the key. A workspace admin can restrict or disable key access.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://public-api.gamma.app";
                readonly url: "https://developers.gamma.app/workspace/get-me.md";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-KEY";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1.0/me";
                    readonly account: "{userId} in {workspaceId}";
                    readonly response_fields: readonly ["userId", "workspaceId"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_standard_theme";
                    readonly request: "GET /v1.0/themes?type=standard&limit=1";
                    readonly summary: "Read the first page of built-in Gamma themes with at most one theme. Returns a theme ID, name, type, color and tone keywords when present, and pagination metadata.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gamma.app/get-started/understanding-the-api-options.md", "https://developers.gamma.app/get-started/access-and-pricing.md", "https://help.gamma.app/en/articles/11962420-does-gamma-have-an-api"];
                readonly quote: "REST requests use an API key in the `X-API-KEY` header.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gamma.app/workspace/get-me.md", "https://developers.gamma.app/workspace/list-themes.md"];
                readonly quote: "No credits are charged.";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gamma.app/get-started/authenticate-with-oauth.md", "https://public-api.gamma.app/.well-known/oauth-protected-resource", "https://auth.gamma.app/.well-known/oauth-authorization-server"];
                readonly quote: "https://auth.gamma.app/oauth/token";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gamma.app/mcp/gamma-mcp-server.md", "https://developers.gamma.app/mcp/mcp-tools-reference.md", "https://mcp.gamma.app/.well-known/oauth-protected-resource", "https://auth.gamma.app/.well-known/oauth-authorization-server"];
                readonly quote: "Registration succeeds only if every redirect URI your client sends matches a pattern Gamma has allowlisted for it";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.gamma.app/guides/async-patterns-and-polling.md", "https://developers.gamma.app/agent-gamma-5/get-agent-generation-status.md", "https://developers.gamma.app/generations-classic/get-generation-status.md", "https://developers.gamma.app/llms.txt"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.gamma_owner_key_receipt";
            readonly detail: "Both fixed API requests returned 401 without a key. The /me response includes the key owner's profile, workspace identity, plan, generation limits, and a remaining credit balance when available. The check returns the authenticated user ID and workspace ID in the credential receipt. The named read exposes one built-in theme page. Owner-key success remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.gamma_bounded_import";
            readonly detail: "The vendor reference includes credit-consuming generation, edit, and image operations, and workspace content mutations. The catalog offers one fixed GET for theme metadata with no content or generation operations.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.gamma_rest_metadata_grant";
            readonly detail: "Gamma REST OAuth supports PKCE, dynamic registration, and audience-bound tokens for https://public-api.gamma.app. The gamma:read scope is documented for gamma metadata and cannot spend credits. The generate scope defaults to full access. A registered client, consent, and the read scope's authority for the curated requests remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.gamma_allowlisted_client_and_budget";
            readonly detail: "Anonymous initialization at https://mcp.gamma.app/mcp returned 401. The challenge metadata identifies the protected resource as https://mcp.gamma.app, distinct from the REST audience, and advertises issuer https://auth.gamma.app with S256 and dynamic registration. Gamma must allowlist the client's redirect URIs. The user selects a workspace and grants access. MCP works on all plans, with credit charges for generation, edits, and images. Client registration, a bounded grant, and authenticated tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gamma_generation_callback";
            readonly detail: "Gamma documents polling an existing generation or edit ID until completion or failure. A supported native callback with a signed delivery receipt remains unverified.";
        }];
    };
};
export default _default;
