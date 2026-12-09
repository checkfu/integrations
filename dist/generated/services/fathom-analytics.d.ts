declare const _default: {
    readonly format: 1;
    readonly id: "fathom-analytics";
    readonly name: "Fathom Analytics";
    readonly reference: {
        readonly domain: "usefathom.com";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Fathom Analytics API credentials";
                readonly permissions: "The selected token determines which API resources can be accessed.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a scoped token in Settings, API.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.usefathom.com/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account";
                    readonly response_fields: readonly ["id"];
                    readonly expect: {
                        readonly object: "account";
                    };
                    readonly account: "{id}";
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.usefathom.com/v1/account";
                            readonly headers: {
                                readonly Accept: "application/json";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "get_account";
                        readonly response: {
                            readonly body: {
                                readonly id: 500302232;
                                readonly object: "account";
                                readonly name: "Fixture";
                            };
                            readonly account: "500302232";
                        };
                        readonly refused_responses: readonly [{
                            readonly id: 500302232;
                            readonly object: "site";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_account";
                    readonly request: "GET /account";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the account behind the token.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://usefathom.com/api/v1/account", "https://usefathom.com/api/v1/authentication"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_credential_receipt";
            readonly detail: "Verify the documented read with an account-owned token.";
        }];
    };
};
export default _default;
