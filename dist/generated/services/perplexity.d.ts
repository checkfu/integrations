declare const _default: {
    readonly format: 1;
    readonly id: "perplexity";
    readonly name: "Perplexity AI";
    readonly reference: {
        readonly domain: "perplexity.ai";
        readonly categories: readonly ["productivity"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Perplexity API key";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.perplexity.ai";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /orchestrator/v1/models";
                    readonly response_type: "object";
                    readonly response_fields: readonly ["data.0.id"];
                    readonly expect: {
                        readonly object: "list";
                        readonly "data.0.object": "model";
                    };
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.perplexity.ai/orchestrator/v1/models";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly object: "list";
                                readonly data: readonly [{
                                    readonly id: "perplexity/example-model";
                                    readonly object: "model";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly object: "list";
                            readonly data: readonly [];
                        }, {
                            readonly object: "list";
                            readonly data: readonly [{
                                readonly id: "perplexity/example-model";
                                readonly object: "error";
                            }];
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "search";
                    readonly request: "POST /search";
                    readonly summary: "Search the web. Successful requests incur Perplexity Search API charges.";
                    readonly input: {
                        readonly query: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "Search query.";
                        };
                        readonly max_results: {
                            readonly type: "integer";
                            readonly enum: readonly [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
                            readonly description: "Maximum number of results. Defaults to ten.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.perplexity.ai/docs/search/quickstart#authentication"];
                readonly quote: "Authorization: Bearer $PERPLEXITY_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://docs.perplexity.ai/docs/search/quickstart", "https://docs.perplexity.ai/api-reference/gateway-models-get", "https://docs.perplexity.ai/docs/orchestrator/faq"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented Orchestrator model metadata read returned HTTP 401 both without credentials and with a placeholder bearer key. A successful live read with an owner-issued project key is pending. The Search API remains an explicit metered action.";
        }];
    };
};
export default _default;
