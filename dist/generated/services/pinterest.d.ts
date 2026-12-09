declare const _default: {
    readonly format: 1;
    readonly id: "pinterest";
    readonly name: "Pinterest";
    readonly reference: {
        readonly domain: "pinterest.com";
        readonly categories: readonly ["social"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.pinterest.com/v5";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user_account";
                    readonly account: "{username}";
                    readonly response_fields: readonly ["username"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.pinterest.com/v5/user_account";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly username: "fixture";
                            };
                            readonly account: "fixture";
                        };
                        readonly action: "read_user_account";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_user_account";
                    readonly request: "GET /user_account";
                    readonly summary: "Read the profile associated with the current Pinterest access token.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use an access token with the user_accounts:read scope.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.pinterest.com/docs/api/v5/user_account-get/", "https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/"];
                readonly quote: "user_accounts:read";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
