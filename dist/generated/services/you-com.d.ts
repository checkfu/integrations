declare const _default: {
    readonly format: 1;
    readonly id: "you-com";
    readonly name: "You.com";
    readonly reference: {
        readonly domain: "you.com";
        readonly categories: readonly ["infrastructure"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://ydc-index.io";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /v1/search";
                    readonly body: {
                        readonly query: "what is distributed tracing";
                        readonly count: 1;
                    };
                    readonly response_fields: readonly ["results", "metadata.search_uuid"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://ydc-index.io/v1/search";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly query: "what is distributed tracing";
                                readonly count: 1;
                            };
                        };
                        readonly auth_headers: {
                            readonly "X-API-Key": "fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly results: {
                                    readonly web: readonly [];
                                };
                                readonly metadata: {
                                    readonly search_uuid: "d23fdd11-9edd-4ce4-86b6-0bb3ac941814";
                                };
                            };
                            readonly account: null;
                        };
                    }];
                };
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Use an API key from the You.com developer dashboard. A live credential check makes one billable search.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://you.com/docs/api-reference/search/v1-search"];
                readonly quote: "A unique API Key is required to authorize API access.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The shared fixture passes. A live receipt requires an owner-issued key and permission to consume one search credit.";
        }];
    };
};
export default _default;
