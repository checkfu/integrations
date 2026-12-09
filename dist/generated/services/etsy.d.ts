declare const _default: {
    readonly format: 1;
    readonly id: "etsy";
    readonly name: "Etsy";
    readonly reference: {
        readonly domain: "etsy.com";
        readonly categories: readonly ["commerce"];
        readonly credentials: {
            readonly application_key: {
                readonly type: "secret";
                readonly label: "Etsy application key (keystring:shared_secret)";
                readonly permissions: "Use the keystring and shared secret of the app you want to check. No user OAuth scopes are needed for application ping.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Application key (keystring:shared_secret)";
                    readonly secret: true;
                    readonly help: "Join the keystring and shared secret from the same app on Etsy's Your Apps page with a colon.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.etsy.com/documentation/reference/#operation/ping";
                readonly base_url: "https://openapi.etsy.com";
                readonly accepts: readonly [{
                    readonly credential: "application_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "application_key";
                        readonly credential_values: {
                            readonly token: "fixture-key:fixture-secret";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://openapi.etsy.com/v3/application/openapi-ping";
                        };
                        readonly auth_headers: {
                            readonly "X-Api-Key": "fixture-key:fixture-secret";
                        };
                        readonly response: {
                            readonly body: {
                                readonly application_id: 123;
                            };
                            readonly account: null;
                        };
                        readonly denied_status: 403;
                    }];
                    readonly request: "GET /v3/application/openapi-ping";
                    readonly response_fields: readonly ["application_id"];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.etsy.com/openapi/generated/oas/3.0.0.json"];
                readonly quote: "A confirmation that the current application has access to the Open API";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.etsy.com/documentation/essentials/requests/", "https://www.etsy.com/openapi/generated/oas/3.0.0.json"];
                readonly quote: "Every request to a v3 API endpoint must include this data in the format";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.etsy_owner_application_key";
            readonly detail: "Verify the ping with an issued Etsy app key. The edge rejects anonymous requests with HTTP 403. The documented application ID is int64, so the receipt checks its presence without projecting it into a string.";
        }];
    };
};
export default _default;
