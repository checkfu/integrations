declare const _default: {
    readonly format: 1;
    readonly id: "ebay";
    readonly name: "eBay";
    readonly reference: {
        readonly domain: "ebay.com";
        readonly categories: readonly ["commerce"];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "eBay Identity API user access token";
                readonly permissions: "Use a production user access token with https://api.ebay.com/oauth/api_scope/commerce.identity.readonly. The check needs no name, address, email, or phone scopes.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                    readonly help: "Authorize an eBay application for the member using the OAuth authorization code grant.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.developer.ebay.com/develop/api/buy/identity_api";
                readonly base_url: "https://apiz.ebay.com/commerce/identity/v1";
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
                            readonly url: "https://apiz.ebay.com/commerce/identity/v1/user/";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly userId: "fixture-user";
                                readonly accountType: "INDIVIDUAL";
                                readonly username: null;
                            };
                            readonly account: "fixture-user";
                        };
                        readonly denied_status: 400;
                    }];
                    readonly request: "GET /user/";
                    readonly response_fields: readonly ["userId"];
                    readonly account: "{userId}";
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.developer.ebay.com/develop/api/buy/identity_api", "https://developer.ebay.com/api-docs/master/commerce/identity/openapi/3/commerce_identity_v1_oas3.json"];
                readonly quote: "The eBay immutable user ID of the user's account and can always be used to identify the user.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.ebay.com/develop/guides/buy/buy-account-management-guide", "https://www.developer.ebay.com/api-docs/handling-error-messages.html"];
                readonly quote: "Access token is missing in the Authorization HTTP request header.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ebay_identity_owner_token";
            readonly detail: "Verify the getUser receipt with an owner-authorized production token. The anonymous endpoint returns OAuth error 1002 with HTTP 400. The receipt uses userId because username can be null.";
        }];
    };
};
export default _default;
