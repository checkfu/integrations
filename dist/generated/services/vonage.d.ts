declare const _default: {
    readonly format: 1;
    readonly id: "vonage";
    readonly name: "Vonage";
    readonly reference: {
        readonly domain: "vonage.com";
        readonly categories: readonly ["communications"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://rest.nexmo.com";
                readonly accepts: readonly [{
                    readonly credential: "account";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{api_key}";
                            readonly password: "{api_secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /account/get-balance";
                    readonly response_fields: readonly ["value", "autoReload"];
                    readonly examples: readonly [{
                        readonly credential: "account";
                        readonly setup_credentials: readonly [];
                        readonly credential_values: {
                            readonly api_key: "fixture-key";
                            readonly api_secret: "fixture-secret";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://rest.nexmo.com/account/get-balance";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZS1rZXk6Zml4dHVyZS1zZWNyZXQ=";
                        };
                        readonly response: {
                            readonly body: {
                                readonly value: 12.34;
                                readonly autoReload: false;
                            };
                            readonly account: null;
                        };
                        readonly action: "get_balance";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_balance";
                    readonly request: "GET /account/get-balance";
                    readonly summary: "Read the account balance and auto-reload setting.";
                }];
            };
        };
        readonly credentials: {
            readonly account: {
                readonly type: "secret";
                readonly label: "Vonage account credentials";
                readonly permissions: "Use the account API key and API secret from the Vonage dashboard.";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "API key";
                    readonly secret: false;
                }, {
                    readonly id: "api_secret";
                    readonly label: "API secret";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.vonage.com/en/api/account?source=account", "https://developer.vonage.com/en/account/code-snippets/account-balance"];
                readonly quote: "Retrieve the current balance of your Vonage API account";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.multi_field_setup";
            readonly detail: "The shared package builds the credential headers. Guided setup for the ID and secret pair is pending.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential.";
        }];
    };
};
export default _default;
