declare const _default: {
    readonly format: 1;
    readonly id: "plivo";
    readonly name: "Plivo";
    readonly reference: {
        readonly domain: "plivo.com";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "auth_id";
            readonly label: "Account Auth ID";
            readonly placeholder: "fixtureAccount";
            readonly pattern: "^[A-Za-z0-9]{1,64}$";
            readonly help: "Use the Auth ID used as the credential username.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.plivo.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "account";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{auth_id}";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /Account/{auth_id}/";
                    readonly account: "{auth_id}";
                    readonly response_fields: readonly ["auth_id"];
                    readonly examples: readonly [{
                        readonly credential: "account";
                        readonly setup_credentials: readonly [];
                        readonly settings: {
                            readonly auth_id: "fixtureAccount";
                        };
                        readonly credential_values: {
                            readonly auth_id: "fixtureAccount";
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.plivo.com/v1/Account/fixtureAccount/";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZUFjY291bnQ6Zml4dHVyZS1hY2Nlc3MtdG9rZW4=";
                        };
                        readonly response: {
                            readonly body: {
                                readonly auth_id: "fixtureAccount";
                                readonly account_type: "standard";
                            };
                            readonly account: "fixtureAccount";
                        };
                        readonly action: "read_account";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_account";
                    readonly request: "GET /Account/{auth_id}/";
                    readonly summary: "Read details of the configured Plivo account.";
                }];
            };
        };
        readonly credentials: {
            readonly account: {
                readonly type: "secret";
                readonly label: "Plivo account credentials";
                readonly permissions: "Use the Auth ID and Auth Token of the configured account.";
                readonly fields: readonly [{
                    readonly id: "auth_id";
                    readonly label: "Auth ID";
                    readonly secret: false;
                }, {
                    readonly id: "token";
                    readonly label: "Auth Token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.plivo.com/docs/account/api/account", "https://docs.plivo.com/docs/voice/api/overview"];
                readonly quote: "Retrieve Account Details";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.multi_field_setup";
            readonly detail: "Guided credential entry for an Auth ID and Auth Token needs multi-field setup. The documented Basic credential and account read use the shared package builders.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
