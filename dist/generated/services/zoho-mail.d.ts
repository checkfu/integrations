declare const _default: {
    readonly format: 1;
    readonly id: "zoho-mail";
    readonly name: "Zoho Mail";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://mail.zoho.com/api";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Zoho-oauthtoken {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /accounts";
                    readonly expect: {
                        readonly "status.code": 200;
                    };
                    readonly response_fields: readonly ["data"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://mail.zoho.com/api/accounts";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Zoho-oauthtoken fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly status: {
                                    readonly code: 200;
                                };
                                readonly data: readonly [{
                                    readonly accountId: "42";
                                    readonly accountName: "fixture";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly status: {
                                readonly code: 401;
                            };
                            readonly data: readonly [];
                        }];
                        readonly action: "list_accounts";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_accounts";
                    readonly request: "GET /accounts";
                    readonly summary: "List the mail accounts visible to the current user.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "US access token";
                readonly permissions: "Use a Zoho OAuth access token with ZohoMail.accounts.READ for this read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Use a token issued for the US data center. Replace the token when it expires.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.zoho.com/mail/help/api/get-all-users-accounts.html", "https://www.zoho.com/mail/help/api/getting-started-with-api.html"];
                readonly quote: "ZohoMail.accounts.READ";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.zoho.com/mail/help/api/get-all-users-accounts.html", "https://www.zoho.com/mail/help/api/getting-started-with-api.html"];
                readonly quote: "Authorization:Zoho-oauthtoken";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "oauth.regional_consent";
            readonly detail: "The documented US access-token request is available. Managed OAuth, refresh, and other data-center routes need account-backed verification.";
        }];
    };
};
export default _default;
