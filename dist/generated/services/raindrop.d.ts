declare const _default: {
    readonly format: 1;
    readonly id: "raindrop";
    readonly name: "Raindrop.io";
    readonly reference: {
        readonly domain: "raindrop.io";
        readonly categories: readonly ["productivity"];
        readonly credentials: {
            readonly test_token: {
                readonly type: "secret";
                readonly label: "Raindrop.io test token";
                readonly permissions: "Grants API access to your Raindrop.io account, including reading and changing bookmarks, collections, tags, and highlights.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Test token";
                    readonly secret: true;
                    readonly help: "Open your app in Raindrop.io Settings under Integrations and copy its Test token for your own account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.raindrop.io";
                readonly accepts: readonly [{
                    readonly credential: "test_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /rest/v1/user";
                    readonly expect: {
                        readonly result: true;
                    };
                    readonly account: "{user._id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_recent_bookmarks";
                    readonly request: "GET /rest/v1/raindrops/0?page=0&perpage=5&sort=-created";
                    readonly summary: "List the five newest bookmarks across the connected library, excluding Trash.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.raindrop.io/v1/authentication", "https://developer.raindrop.io/v1/authentication/token", "https://developer.raindrop.io/v1/authentication/calls"];
                readonly quote: "Bearer access_token";
            };
            readonly rest_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.raindrop.io/v1/authentication/token"];
                readonly quote: "https://raindrop.io/oauth/access_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.raindrop.io/v1/user/authenticated", "https://developer.raindrop.io/v1/raindrops/multiple", "https://developer.raindrop.io/llms.txt"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.raindrop.io/mcp/mcp", "https://help.raindrop.io/integrations/mcp", "https://blog.raindrop.io/connect-agent/"];
                readonly quote: "Authorization: Bearer <your-token>";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.raindrop.io/.well-known/oauth-protected-resource", "https://api.raindrop.io/.well-known/oauth-protected-resource/rest/v2/ai/mcp", "https://api.raindrop.io/.well-known/oauth-authorization-server"];
                readonly quote: "https://api.raindrop.io/v2/oauth/access_token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vendor_openapi";
            readonly detail: "Raindrop.io publishes REST endpoint documentation. A first-party machine-readable OpenAPI document remains unverified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.json_token_exchange";
            readonly detail: "App OAuth for other accounts uses a JSON token exchange and refresh. This definition uses the documented token for the owner's account.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_delivery_proof";
            readonly detail: "A first-party outbound webhook protocol and signed delivery example remain unverified in the bookmark API documentation.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.resource_metadata_scope";
            readonly detail: "The official endpoint is https://api.raindrop.io/rest/v2/ai/mcp. Its anonymous challenge points to metadata identifying /rest/v2. Separate path-scoped metadata matches the exact endpoint and its issuer advertises dynamic client registration and S256. The documented REST bearer option still needs a qualified catalog setup.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.account_plan_qualification";
            readonly detail: "The developer guide describes the beta as Pro-only. The current help and product announcement describe Free filtering and Pro text and semantic search. Live plan behavior remains unverified.";
        }];
    };
};
export default _default;
