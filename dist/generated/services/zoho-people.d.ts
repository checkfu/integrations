declare const _default: {
    readonly format: 1;
    readonly id: "zoho-people";
    readonly name: "Zoho People";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["hr"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://people.zoho.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Zoho-oauthtoken {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/forms/employee/views";
                    readonly response_fields: readonly ["response.result"];
                    readonly expect: {
                        readonly "response.status": 0;
                    };
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://people.zoho.com/api/forms/employee/views";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Zoho-oauthtoken fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly response: {
                                    readonly status: 0;
                                    readonly result: readonly [{
                                        readonly viewId: "42";
                                        readonly viewName: "Example_View";
                                    }];
                                };
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly response: {
                                readonly status: 1;
                                readonly errors: {
                                    readonly code: 7011;
                                    readonly message: "Invalid form";
                                };
                            };
                        }];
                        readonly action: "list_employee_form_views";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_employee_form_views";
                    readonly request: "GET /api/forms/employee/views";
                    readonly summary: "List available views of the Employee form.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a US data center access token with the ZOHOPEOPLE.forms.READ scope.";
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
                readonly from: readonly ["https://www.zoho.com/people/api/fetch-view.html", "https://www.zoho.com/people/api/oauth-steps.html"];
                readonly quote: "Fetch View of a Specific Form API";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response pass the shared conformance checks. A live receipt needs an owner-issued credential.";
        }];
    };
};
export default _default;
