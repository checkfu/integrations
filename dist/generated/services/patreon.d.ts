declare const _default: {
    readonly format: 1;
    readonly id: "patreon";
    readonly name: "Patreon";
    readonly reference: {
        readonly domain: "patreon.com";
        readonly categories: readonly ["commerce"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://www.patreon.com/api/oauth2/v2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /identity";
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.id"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://www.patreon.com/api/oauth2/v2/identity";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly id: "42";
                                    readonly type: "user";
                                };
                            };
                            readonly account: "42";
                        };
                        readonly action: "read_identity";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_identity";
                    readonly request: "GET /identity";
                    readonly summary: "Read the identity of the current Patreon user.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use an API v2 access token with the identity scope.";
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
                readonly from: readonly ["https://docs.patreon.com/"];
                readonly quote: "GET /api/oauth2/v2/identity";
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
