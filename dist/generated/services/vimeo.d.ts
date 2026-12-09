declare const _default: {
    readonly format: 1;
    readonly id: "vimeo";
    readonly name: "Vimeo";
    readonly reference: {
        readonly domain: "vimeo.com";
        readonly categories: readonly ["video"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Vimeo authenticated access token";
                readonly permissions: "Use an authenticated member token with public scope to read the token holder's user URI.";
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
                readonly url: "https://developer.vimeo.com/api/reference/";
                readonly base_url: "https://api.vimeo.com";
                readonly headers: {
                    readonly Accept: "application/vnd.vimeo.user+json;version=3.4";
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
                            readonly url: "https://api.vimeo.com/me?fields=uri";
                            readonly headers: {
                                readonly Accept: "application/vnd.vimeo.user+json;version=3.4";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly uri: "/users/1234";
                            };
                            readonly account: "/users/1234";
                        };
                        readonly action: "get_authorized_user";
                    }];
                    readonly request: "GET /me?fields=uri";
                    readonly account: "{uri}";
                };
                readonly actions: readonly [{
                    readonly name: "get_authorized_user";
                    readonly request: "GET /me?fields=uri";
                    readonly summary: "Read the authenticated member's Vimeo user URI.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.vimeo.com/api/reference/", "https://developer.vimeo.com/api/authentication", "https://developer.vimeo.com/api/common-formats"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vimeo_owner_user_receipt";
            readonly detail: "Confirm the filtered member result with a user-authorized token. An application-only token cannot read this endpoint.";
        }];
    };
};
export default _default;
