declare const _default: {
    readonly format: 1;
    readonly id: "plaid";
    readonly name: "Plaid";
    readonly reference: {
        readonly domain: "plaid.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://production.plaid.com";
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "PLAID-SECRET";
                        readonly value: "{secret}";
                        readonly headers: {
                            readonly "PLAID-CLIENT-ID": "{client_id}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "POST /institutions/get";
                    readonly body: {
                        readonly count: 1;
                        readonly offset: 0;
                        readonly country_codes: readonly ["US"];
                    };
                    readonly response_fields: readonly ["institutions", "request_id", "total"];
                    readonly examples: readonly [{
                        readonly credential: "client";
                        readonly setup_credentials: readonly [];
                        readonly credential_values: {
                            readonly client_id: "fixture-client-id";
                            readonly secret: "fixture-secret";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://production.plaid.com/institutions/get";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly count: 1;
                                readonly offset: 0;
                                readonly country_codes: readonly ["US"];
                            };
                        };
                        readonly auth_headers: {
                            readonly "PLAID-CLIENT-ID": "fixture-client-id";
                            readonly "PLAID-SECRET": "fixture-secret";
                        };
                        readonly response: {
                            readonly body: {
                                readonly institutions: readonly [];
                                readonly request_id: "fixture-receipt";
                                readonly total: 0;
                            };
                            readonly account: null;
                        };
                        readonly denied_status: 400;
                        readonly refused_responses: readonly [{
                            readonly error_type: "INVALID_INPUT";
                            readonly error_code: "INVALID_API_KEYS";
                            readonly request_id: "fixture-error";
                        }];
                    }];
                };
            };
        };
        readonly credentials: {
            readonly client: {
                readonly type: "secret";
                readonly label: "Plaid Production credentials";
                readonly permissions: "Use the client ID and secret from the same Plaid Production application.";
                readonly fields: readonly [{
                    readonly id: "client_id";
                    readonly label: "Client ID";
                    readonly secret: false;
                }, {
                    readonly id: "secret";
                    readonly label: "Client secret";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://plaid.com/docs/api/institutions/#institutionsget", "https://plaid.com/docs/errors/invalid-input/#invalid_api_keys"];
                readonly quote: "PLAID-CLIENT-ID";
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
