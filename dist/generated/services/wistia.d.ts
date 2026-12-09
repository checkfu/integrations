declare const _default: {
    readonly format: 1;
    readonly id: "wistia";
    readonly name: "Wistia";
    readonly reference: {
        readonly domain: "wistia.com";
        readonly categories: readonly ["video"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Wistia Data API token";
                readonly permissions: "Use an account API token authorized for the current-account endpoint.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Wistia API token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.wistia.com/reference/getaccountdetails";
                readonly base_url: "https://api.wistia.com/modern";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "X-Wistia-API-Version": "2026-11";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.wistia.com/modern/account";
                            readonly headers: {
                                readonly "X-Wistia-API-Version": "2026-11";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: 42;
                                readonly name: "Fixture video account";
                            };
                            readonly account: "42";
                        };
                        readonly action: "get_current_account";
                        readonly denied_status: 403;
                    }];
                    readonly request: "GET /account";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_account";
                    readonly request: "GET /account";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the authorized Wistia account's name, URL, and media counts.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.wistia.com/reference/getaccountdetails.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.wistia_owner_token_receipt";
            readonly detail: "Verify the current-account response with an owner-supplied Data API token. Wistia rejects expiring tokens created with authorizations on this endpoint.";
        }];
    };
};
export default _default;
