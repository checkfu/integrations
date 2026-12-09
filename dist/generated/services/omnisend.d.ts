declare const _default: {
    readonly format: 1;
    readonly id: "omnisend";
    readonly name: "Omnisend";
    readonly reference: {
        readonly domain: "omnisend.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Omnisend segments API key";
                readonly permissions: "Use a brand API key with the least access needed to list segments.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Issue a brand key from Omnisend's API keys settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.omnisend.com/api";
                readonly headers: {
                    readonly "Omnisend-Version": "2026-03-15";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Omnisend-API-Key {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /segments?limit=1";
                    readonly response_fields: readonly ["segments", "paging"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.omnisend.com/api/segments?limit=1";
                            readonly headers: {
                                readonly "Omnisend-Version": "2026-03-15";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Omnisend-API-Key fixture";
                        };
                        readonly action: "list_first_segment";
                        readonly response: {
                            readonly body: {
                                readonly segments: readonly [];
                                readonly paging: {
                                    readonly hasMore: false;
                                };
                            };
                            readonly account: null;
                        };
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_segment";
                    readonly request: "GET /segments?limit=1";
                    readonly summary: "Read the first segment in the selected brand and its pagination metadata.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://api-docs.omnisend.com/reference/overview", "https://api-docs.omnisend.com/reference/get_segments", "https://api-docs.omnisend.com/reference/pagination"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://api-docs.omnisend.com/reference/authentication", "https://support.omnisend.com/en/articles/1061890-generate-an-api-key-in-omnisend"];
                readonly quote: "Authorization: Omnisend-API-Key YOUR-API-KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.omnisend_brand_segment";
            readonly detail: "Verify the minimum API key permissions and a returned segment page against the dated stable API.";
        }];
    };
};
export default _default;
