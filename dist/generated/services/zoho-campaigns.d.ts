declare const _default: {
    readonly format: 1;
    readonly id: "zoho-campaigns";
    readonly name: "Zoho Campaigns";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["marketing"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://campaigns.zoho.com/api/v1.1";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Zoho-oauthtoken {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /getmailinglists?resfmt=JSON&sort=asc&fromindex=1&range=1";
                    readonly expect: {
                        readonly code: "0";
                        readonly status: "success";
                    };
                    readonly response_fields: readonly ["list_of_details"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://campaigns.zoho.com/api/v1.1/getmailinglists?resfmt=JSON&sort=asc&fromindex=1&range=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Zoho-oauthtoken fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly code: "0";
                                readonly status: "success";
                                readonly list_of_details: readonly [{
                                    readonly listname: "Example";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly code: "2706";
                            readonly status: "error";
                        }];
                    }];
                };
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "US access token";
                readonly permissions: "Use a Zoho OAuth access token with ZohoCampaigns.contact.READ for this read.";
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
                readonly from: readonly ["https://www.zoho.com/campaigns/help/developers/get-mailing-lists.html"];
                readonly quote: "ZohoCampaigns.contact.READ";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.zoho.com/campaigns/help/developers/get-mailing-lists.html", "https://www.zoho.com/campaigns/help/developers/access-token.html"];
                readonly quote: "Authorization: Zoho-oauthtoken";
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
