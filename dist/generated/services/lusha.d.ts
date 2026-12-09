declare const _default: {
    readonly format: 1;
    readonly id: "lusha";
    readonly name: "Lusha";
    readonly reference: {
        readonly domain: "lusha.com";
        readonly categories: readonly ["sales"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lusha API key";
                readonly permissions: "Use an API key from the Lusha account with access to the v3 usage endpoint.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the API settings of the target Lusha account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.lusha.com/account/usage";
                readonly base_url: "https://api.lusha.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "api_key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v3/account/usage";
                    readonly response_fields: readonly ["credits.remaining", "rateLimits", "plan.category", "pricing"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.lusha.com/v3/account/usage";
                        };
                        readonly auth_headers: {
                            readonly api_key: "fixture";
                        };
                        readonly action: "get_account_usage";
                        readonly response: {
                            readonly body: {
                                readonly credits: {
                                    readonly remaining: 0;
                                };
                                readonly rateLimits: {
                                    readonly daily: null;
                                };
                                readonly plan: {
                                    readonly category: "professional";
                                };
                                readonly pricing: {};
                            };
                            readonly account: null;
                        };
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_account_usage";
                    readonly request: "GET /v3/account/usage";
                    readonly summary: "Read the authorized account's credits, rate limits, plan and API credit costs.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.lusha.com/account/usage", "https://docs.lusha.com/api-reference/account/get-account-usage"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.lusha.com/account/usage", "https://www.lusha.com/releases/lusha-api-v3/", "https://docs.lusha.com/authentication"];
                readonly quote: "api_key: YOUR_API_KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.lusha_owner_usage";
            readonly detail: "Verify the v3 usage response with an owner-issued key. The documented usage read allows five requests per minute.";
        }];
    };
};
export default _default;
