declare const _default: {
    readonly format: 1;
    readonly id: "posthog";
    readonly name: "PostHog";
    readonly reference: {
        readonly domain: "posthog.com";
        readonly categories: readonly ["analytics"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.posthog.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region}.posthog.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/users/@me/";
                    readonly account: "{email}";
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /api/users/@me/";
                    readonly summary: "Get the authenticated user (Retrieve users with @me as the uuid); needs the user:read scope.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "PostHog Cloud region";
            readonly placeholder: "us";
            readonly help: "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.";
            readonly pattern: "^(us|eu)$";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Personal API key";
                readonly permissions: "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API key";
                    readonly secret: true;
                    readonly help: "Create one under Personal API keys in your PostHog account settings, choosing only the scopes you need (the MCP Server preset for the MCP server). The value is shown once. Needs the user:read scope for the connection check.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://posthog.com/docs", "https://posthog.com/pricing", "https://posthog.com/handbook/brand/assets.md", "https://posthog.com/handbook/brand/foundations.md", "https://brand.posthog.com/logo", "https://brand.posthog.com/catalog.json"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://posthog.com/docs/api/personal-api-keys.md", "https://posthog.com/docs/model-context-protocol/faq"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://posthog.com/docs/api"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://posthog.com/docs/api", "https://posthog.com/docs/api/users"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://posthog.com/docs/model-context-protocol", "https://posthog.com/docs/model-context-protocol/faq"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://posthog.com/docs/data-pipelines/destinations/webhook"];
            };
        };
    };
};
export default _default;
