declare const _default: {
    readonly format: 1;
    readonly id: "trustpilot";
    readonly name: "Trustpilot";
    readonly reference: {
        readonly domain: "trustpilot.com";
        readonly categories: readonly ["customer-support", "marketing"];
        readonly settings: readonly [{
            readonly id: "business_unit_id";
            readonly label: "Trustpilot business unit ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "4bf2b69100006400050ce5ee";
            readonly help: "Obtain the ID for the business unit using the documented domain lookup.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Trustpilot API key";
                readonly permissions: "Use a key with Business API access. The check reads public categories for the selected business unit.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.trustpilot.com/business-units-api";
                readonly base_url: "https://api.trustpilot.com/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "apikey";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly business_unit_id: "4bf2b69100006400050ce5ee";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.trustpilot.com/v1/business-units/4bf2b69100006400050ce5ee/categories";
                        };
                        readonly auth_headers: {
                            readonly apikey: "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly categories: readonly [];
                                readonly predictedTopCategory: null;
                            };
                            readonly account: null;
                        };
                        readonly action: "get_business_categories";
                        readonly denied_status: 403;
                    }];
                    readonly request: "GET /business-units/{business_unit_id}/categories";
                    readonly response_fields: readonly ["categories"];
                };
                readonly actions: readonly [{
                    readonly name: "get_business_categories";
                    readonly request: "GET /business-units/{business_unit_id}/categories";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read categories for the selected Trustpilot business unit.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.trustpilot.com/business-units-api", "https://developers.trustpilot.com/business-units-api-overview"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.trustpilot_owner_categories";
            readonly detail: "Verify the categories response with a Business API key and the configured unit. Public categories do not establish ownership of the unit.";
        }];
    };
};
export default _default;
