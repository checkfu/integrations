declare const _default: {
    readonly format: 1;
    readonly id: "rippling";
    readonly name: "Rippling";
    readonly reference: {
        readonly domain: "rippling.com";
        readonly categories: readonly ["hr"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Rippling API token";
                readonly permissions: "Select only companies.read. The token can read company records that the issuing user's permission profile allows.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "In the Developer app, open API credentials and create a token with companies.read. Copy it when it is shown.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://rest.ripplingapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /companies/?limit=1";
                    readonly response_fields: readonly ["results.0.id"];
                    readonly account: "{results.0.id}";
                    readonly examples: readonly [{
                        readonly credential: "api_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://rest.ripplingapis.com/companies/?limit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "list_first_company";
                        readonly response: {
                            readonly body: {
                                readonly results: readonly [{
                                    readonly id: "507f1f77bcf86cd799439011";
                                    readonly name: "Fixture";
                                }];
                                readonly next_link: null;
                            };
                            readonly account: "507f1f77bcf86cd799439011";
                        };
                        readonly refused_responses: readonly [{
                            readonly results: readonly [];
                            readonly next_link: null;
                        }, {
                            readonly results: readonly [{
                                readonly id: null;
                                readonly name: "Fixture";
                            }];
                            readonly next_link: null;
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_company";
                    readonly request: "GET /companies/?limit=1";
                    readonly summary: "Read at most one company record visible to this token without expanding legal entities.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.rippling.com/documentation/rest-api/essentials/quickstart", "https://developer.rippling.com/documentation/rest-api/reference/list-companies"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.rippling.com/documentation/rest-api/essentials/api-tokens"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_company_token_receipt";
            readonly detail: "Verify one company record with an account owner's companies.read token and confirm that the permission profile exposes its identifier.";
        }];
    };
};
export default _default;
