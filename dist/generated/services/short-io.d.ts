declare const _default: {
    readonly format: 1;
    readonly id: "short-io";
    readonly name: "Short.io";
    readonly reference: {
        readonly domain: "short.io";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Short.io API credentials";
                readonly permissions: "Use a secret API key for an account with a configured domain.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a secret key under Settings, API keys.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.short.io";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/domains?limit=1";
                    readonly response_type: "array";
                    readonly response_fields: readonly ["0.id", "0.hostname"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.short.io/api/domains?limit=1";
                            readonly headers: {
                                readonly Accept: "application/json";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "fixture";
                        };
                        readonly action: "list_first_domain";
                        readonly response: {
                            readonly body: readonly [{
                                readonly id: 12345;
                                readonly hostname: "links.example.com";
                            }];
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [readonly [], {
                            readonly "0": {
                                readonly id: 12345;
                                readonly hostname: "links.example.com";
                            };
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_domain";
                    readonly request: "GET /api/domains?limit=1";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read at most one domain visible to the account.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.short.io/reference/get_api-domains", "https://developers.short.io/docs/getting-a-list-of-domains"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_credential_receipt";
            readonly detail: "Verify a bounded page with an owner key and at least one configured domain. An empty array provides no domain receipt.";
        }];
    };
};
export default _default;
