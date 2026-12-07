declare const _default: {
    readonly format: 1;
    readonly id: "jina-ai";
    readonly name: "Jina AI";
    readonly reference: {
        readonly domain: "jina.ai";
        readonly categories: readonly ["infrastructure", "documentation"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Jina AI API key";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.jina.ai/openapi.json";
                readonly base_url: "https://api.jina.ai";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/batches?limit=1";
                    readonly response_fields: readonly ["length"];
                };
                readonly actions: readonly [{
                    readonly name: "list_models";
                    readonly request: "GET /v1/models";
                    readonly summary: "Read the available models, supported inputs, and pricing without running inference.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.jina.ai/v1";
                readonly accepts: readonly [{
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
                readonly from: readonly ["https://api.jina.ai/openapi.json"];
                readonly quote: "Authorization: Bearer jina_YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.jina.ai/docs", "https://api.jina.ai/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://github.com/jina-ai/MCP#usage"];
                readonly quote: "https://mcp.jina.ai/v1";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.batch_key_tier_validation";
            readonly detail: "Listing batch jobs requires an API key. Validate live keys against the supported batch-access tiers.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.tool_access_qualification";
            readonly detail: "Anonymous initialization works. Access and rate limits vary by tool and key.";
        }];
    };
};
export default _default;
