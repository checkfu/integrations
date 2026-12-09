declare const _default: {
    readonly format: 1;
    readonly id: "unbounce";
    readonly name: "Unbounce";
    readonly reference: {
        readonly domain: "unbounce.com";
        readonly categories: readonly ["marketing", "website-builder"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Unbounce OAuth access token";
                readonly permissions: "Uses the access granted by the signed-in Unbounce user. The check reads only the authenticated user record.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.unbounce.com/api_reference/";
                readonly base_url: "https://api.unbounce.com";
                readonly headers: {
                    readonly Accept: "application/vnd.unbounce.api.v0.4+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.unbounce.com/users/self";
                            readonly headers: {
                                readonly Accept: "application/vnd.unbounce.api.v0.4+json";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "1460053";
                            };
                            readonly account: "1460053";
                        };
                        readonly action: "get_current_user";
                    }];
                    readonly request: "GET /users/self";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /users/self";
                    readonly response_media_type: "application/vnd.unbounce.api.v0.4+json";
                    readonly summary: "Read the authenticated Unbounce user's profile.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.unbounce.com/getting_started/", "https://developer.unbounce.com/api_reference/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.unbounce_owner_identity_receipt";
            readonly detail: "Confirm the authenticated user using an approved Unbounce OAuth access token.";
        }];
    };
};
export default _default;
