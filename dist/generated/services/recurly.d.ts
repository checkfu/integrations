declare const _default: {
    readonly format: 1;
    readonly id: "recurly";
    readonly name: "Recurly";
    readonly reference: {
        readonly domain: "recurly.com";
        readonly categories: readonly ["payments"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://v3.recurly.com";
                readonly headers: {
                    readonly Accept: "application/vnd.recurly.v2021-02-25+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /sites?limit=1";
                    readonly expect: {
                        readonly object: "list";
                    };
                    readonly response_fields: readonly ["data"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://v3.recurly.com/sites?limit=1";
                            readonly headers: {
                                readonly Accept: "application/vnd.recurly.v2021-02-25+json";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZS1hY2Nlc3MtdG9rZW46";
                        };
                        readonly response: {
                            readonly body: {
                                readonly object: "list";
                                readonly has_more: false;
                                readonly next: null;
                                readonly data: readonly [{
                                    readonly id: "fixture-site";
                                }];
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
                readonly label: "Recurly private API key";
                readonly permissions: "Use a Recurly private REST API key. The request reads one available site.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.recurly.com/recurly-subscriptions/v2021-02-25/reference/list_sites", "https://docs.recurly.com/recurly-subscriptions/v2021-02-25/reference/getting-started-v2021-02-25", "https://docs.recurly.com/recurly-subscriptions/docs/upgrade-to-api-v3", "https://docs.recurly.com/recurly-recover/docs/api-reference"];
                readonly quote: "Limit number of records 1-200";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "actions.static_accept";
            readonly detail: "The site check uses the documented versioned Accept header. Importing this read as a named tool needs that header to survive projection.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
