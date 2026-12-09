declare const _default: {
    readonly format: 1;
    readonly id: "zoho-invoice";
    readonly name: "Zoho Invoice";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["accounting"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://www.zohoapis.com/invoice/v3";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Zoho-oauthtoken {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /organizations";
                    readonly expect: {
                        readonly code: 0;
                    };
                    readonly response_fields: readonly ["organizations"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://www.zohoapis.com/invoice/v3/organizations";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Zoho-oauthtoken fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly code: 0;
                                readonly organizations: readonly [{
                                    readonly organization_id: "42";
                                    readonly name: "Example Company";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly code: 1;
                            readonly organizations: readonly [];
                        }];
                        readonly action: "list_organizations";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_organizations";
                    readonly request: "GET /organizations";
                    readonly summary: "List the organizations available to the authenticated Zoho Invoice user.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "US access token";
                readonly permissions: "Use a Zoho OAuth access token with ZohoInvoice.settings.READ for this read.";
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
                readonly from: readonly ["https://www.zoho.com/invoice/api/v3/organizations/", "https://www.zoho.com/invoice/api/v3/introduction/"];
                readonly quote: "ZohoInvoice.settings.READ";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.zoho.com/invoice/api/v3/organizations/", "https://www.zoho.com/invoice/api/v3/introduction/"];
                readonly quote: "Zoho-oauthtoken";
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
