declare const _default: {
    readonly format: 1;
    readonly id: "people-data-labs";
    readonly name: "People Data Labs";
    readonly reference: {
        readonly domain: "peopledatalabs.com";
        readonly categories: readonly ["analytics"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.peopledatalabs.com/v5";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "x-api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /company/clean?website=peopledatalabs.com";
                    readonly response_fields: readonly ["id", "website"];
                    readonly expect: {
                        readonly status: 200;
                        readonly website: "peopledatalabs.com";
                    };
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.peopledatalabs.com/v5/company/clean?website=peopledatalabs.com";
                        };
                        readonly auth_headers: {
                            readonly "x-api-key": "fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly status: 200;
                                readonly id: "example_company";
                                readonly name: "People Data Labs";
                                readonly website: "peopledatalabs.com";
                            };
                            readonly account: null;
                        };
                    }];
                };
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Use a People Data Labs API key with access to the Company Cleaner API.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.peopledatalabs.com/docs/quickstart-cleaner-apis.md"];
                readonly quote: "company/clean?website=peopledatalabs.com";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
