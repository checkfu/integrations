declare const _default: {
    readonly format: 1;
    readonly id: "tavily";
    readonly name: "Tavily";
    readonly reference: {
        readonly domain: "tavily.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Tavily API key";
                readonly permissions: "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Tavily API key";
                    readonly secret: true;
                    readonly help: "Create a key in the intended workspace in the Tavily dashboard. Key management and visibility depend on your workspace role and the organization's key policies.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Tavily";
                readonly permissions: "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option.";
                readonly discover: "https://mcp.tavily.com/mcp";
                readonly registration: "client_id_document";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.tavily.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /usage";
                    readonly response_fields: readonly ["key.usage", "account.current_plan"];
                };
                readonly actions: readonly [{
                    readonly name: "get_api_usage";
                    readonly request: "GET /usage";
                    readonly summary: "Read current-cycle credits for the selected key and the account's plan and pay-as-you-go usage and limits, including endpoint-level counters.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.tavily.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.tavily.com/documentation/api-headers.md", "https://docs.tavily.com/documentation/platform/managing-organizations.md"];
                readonly quote: "Authorization: Bearer tvly-YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.tavily.com/documentation/api-reference/endpoint/usage.md", "https://docs.tavily.com/documentation/api-credits.md"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.tavily.com/documentation/api-reference/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.tavily.com/documentation/mcp.md", "https://raw.githubusercontent.com/tavily-ai/tavily-mcp/main/README.md"];
                readonly quote: "the account's mcp_auth_default key";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mcp.tavily.com/.well-known/oauth-protected-resource/mcp", "https://mcp.tavily.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://mcp.tavily.com/register";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.tavily.com/llms.txt", "https://docs.tavily.com/documentation/api-reference/endpoint/research-get.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.tavily_account_identity";
            readonly detail: "GET /usage requires a key and returns usage and plan data. The response has no account identifier.";
        }, {
            readonly surface: "api";
            readonly needs: "api.tavily_scoped_openapi";
            readonly detail: "The vendor OpenAPI includes credit-consuming search, extract, crawl, map, and research operations. This entry exposes the usage request while a scoped document import remains unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.tavily_oauth_and_tool_access";
            readonly detail: "The public protected-resource document names the URL without a trailing slash. Its issuer advertises S256 and client ID metadata documents, with Dynamic Client Registration available as an alternative. Sign-in asks the user to choose an account. Real registration, account consent, any default-key creation, and authenticated tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.tavily_vendor_delivery";
            readonly detail: "The vendor documents retrieving research status and results by request ID. First-party webhook registration, delivery, and signature evidence remain unverified.";
        }];
    };
};
export default _default;
