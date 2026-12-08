declare const _default: {
    readonly format: 1;
    readonly id: "brave-search";
    readonly name: "Brave Search";
    readonly reference: {
        readonly domain: "search.brave.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Brave Search API subscription key";
                readonly permissions: "Quotas, result types and permitted use depend on the key's subscription. These catalog requests use Web Search.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Brave Search subscription key";
                    readonly secret: true;
                    readonly help: "In the Brave Search API dashboard, generate a key for a plan that includes Web Search.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://api-dashboard.search.brave.com/api-reference/web/search/get";
                readonly base_url: "https://api.search.brave.com/res";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Subscription-Token";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/web/search?q=example&count=1&result_filter=web";
                    readonly expect: {
                        readonly type: "search";
                    };
                    readonly response_fields: readonly ["type"];
                };
                readonly actions: readonly [{
                    readonly name: "search_web_pages";
                    readonly request: "GET /v1/web/search?q={query}&count=5&result_filter=web";
                    readonly summary: "Find up to five web pages for a query. The query is sent to Brave Search.";
                    readonly input: {
                        readonly query: {
                            readonly type: "string";
                            readonly description: "Search terms, up to 600 characters and 75 words.";
                            readonly required: true;
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-dashboard.search.brave.com/documentation/guides/authentication"];
                readonly quote: "All requests to the Brave Search API must include an API key in the `X-Subscription-Token` HTTP header.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-dashboard.search.brave.com/api-reference/web/search/get", "https://api-dashboard.search.brave.com/documentation/services/web-search"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api-dashboard.search.brave.com/documentation/quickstart", "https://github.com/brave/brave-search-mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.brave_search_owner_web_receipt";
            readonly detail: "An anonymous request returned a 422 validation response. The credential check submits one fixed search and can use one request of the subscription quota. A positive receipt with a subscription key remains pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.brave_search_hosted_endpoint";
            readonly detail: "Brave publishes an MCP server that an operator can run. A first-party hosted URL for the remote catalog remains unverified.";
        }];
    };
};
export default _default;
