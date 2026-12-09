declare const _default: {
    readonly format: 1;
    readonly id: "mastodon";
    readonly name: "Mastodon";
    readonly reference: {
        readonly domain: "joinmastodon.org";
        readonly categories: readonly ["social"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mastodon instance hostname";
            readonly help: "Enter the public HTTPS hostname where your Mastodon user token was issued.";
            readonly host: {
                readonly owner_named: true;
            };
            readonly pattern: "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$";
        }];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Mastodon user access token";
                readonly permissions: "Use the profile scope when supported. On an older instance that lists read:accounts, use that scope.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                    readonly help: "Authorize an OAuth application as the user in the selected Mastodon instance and use its user access token.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.joinmastodon.org/methods/accounts/";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v1/accounts/verify_credentials";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id", "username", "source"];
                    readonly examples: readonly [{
                        readonly credential: "user_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly host: "mastodon.social";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://mastodon.social/api/v1/accounts/verify_credentials";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "get_current_account";
                        readonly response: {
                            readonly body: {
                                readonly id: "1080257";
                                readonly username: "fixture";
                                readonly source: {
                                    readonly note: "";
                                };
                            };
                            readonly account: "1080257";
                        };
                        readonly rejected_settings: readonly [{
                            readonly setting: "host";
                            readonly value: "127.0.0.1";
                        }, {
                            readonly setting: "host";
                            readonly value: "localhost";
                        }, {
                            readonly setting: "host";
                            readonly value: "mastodon.social/elsewhere";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_account";
                    readonly request: "GET /api/v1/accounts/verify_credentials";
                    readonly summary: "Read the token owner’s profile and account preferences on the selected Mastodon instance.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.joinmastodon.org/methods/accounts/#verify_credentials", "https://docs.joinmastodon.org/entities/Account/"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.joinmastodon.org/api/oauth-scopes/", "https://docs.joinmastodon.org/client/authorized/"];
                readonly quote: "Authorization: Bearer <access_token>";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.mastodon_owner_profile";
            readonly detail: "Verify a user token in its issuing instance. The public mastodon.social endpoint rejects anonymous requests.";
        }];
    };
};
export default _default;
