declare const _default: {
    readonly format: 1;
    readonly id: "mural";
    readonly name: "Mural";
    readonly reference: {
        readonly domain: "mural.co";
        readonly categories: readonly ["design", "whiteboards"];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Mural OAuth user access token";
                readonly permissions: "Authorize a Mural application with the identity:read scope.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                    readonly help: "Obtain a fresh user access token from a Mural application using an authorization code grant. Tokens expire after 15 minutes by default.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.mural.co/public/reference/getcurrentmember";
                readonly base_url: "https://app.mural.co/api/public/v1";
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "user_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://app.mural.co/api/public/v1/users/me";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly value: {
                                    readonly id: "u000000000000000000000000";
                                    readonly type: "member";
                                };
                            };
                            readonly account: "u000000000000000000000000";
                        };
                    }];
                    readonly request: "GET /users/me";
                    readonly expect: {
                        readonly "value.type": "member";
                    };
                    readonly response_fields: readonly ["value.id"];
                    readonly account: "{value.id}";
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.mural.co/public/reference/getcurrentmember"];
                readonly quote: "Returns information for the currently authenticated user.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.mural.co/public/docs/oauth", "https://developers.mural.co/public/reference/getcurrentmember"];
                readonly quote: "Authorization scope: identity:read";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.mural_owner_identity";
            readonly detail: "Verify the member identity envelope with a real identity-scoped token. The receipt retains only the member ID. This check accepts a supplied access token and the owner must refresh it through Mural.";
        }];
    };
};
export default _default;
