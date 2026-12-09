declare const _default: {
    readonly format: 1;
    readonly id: "rootly";
    readonly name: "Rootly";
    readonly reference: {
        readonly domain: "rootly.com";
        readonly categories: readonly ["incident-management"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Rootly API key";
                readonly permissions: "Select a key with access to the intended team's services. The API permissions come from the key's organization roles or the teams assigned to it.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Issue a suitable token in Organization Settings, then API Keys. New keys require an expiration date.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.rootly.com/api-reference/services/list-services";
                readonly base_url: "https://api.rootly.com/v1";
                readonly headers: {
                    readonly Accept: "application/vnd.api+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /services?page%5Bsize%5D=1";
                    readonly response_fields: readonly ["data", "links", "meta"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.rootly.com/v1/services?page%5Bsize%5D=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: readonly [];
                                readonly links: {};
                                readonly meta: {
                                    readonly current_page: 1;
                                    readonly total_count: 0;
                                };
                            };
                            readonly account: null;
                        };
                    }];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.rootly.com/api-reference/services/list-services"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.rootly.com/api-reference/services/list-services", "https://docs.rootly.com/api-reference/overview.md"];
                readonly quote: "Bearer authentication header of the form";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.rootly_owner_service_page";
            readonly detail: "Verify one service page with an owner-issued key confined to the intended teams or roles. The service response contains internal routing and contact metadata. The check retains only pass or fail.";
        }];
    };
};
export default _default;
