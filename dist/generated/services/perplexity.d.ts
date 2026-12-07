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
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.perplexity.ai/docs/search/quickstart"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.non_billable_credential_check";
            readonly detail: "The Search API charges per successful query. Search is an explicit action and is never used as an automatic key check.";
        }];
    };
};
export default _default;
