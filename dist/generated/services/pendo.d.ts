declare const _default: {
    readonly format: 1;
    readonly id: "pendo";
    readonly name: "Pendo";
    readonly reference: {
        readonly domain: "pendo.io";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Pendo environment";
            readonly help: "Choose the hostname you use to sign in to the Pendo subscription.";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "app.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "app.eu.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "us1";
                readonly label: "US1";
                readonly hosts: {
                    readonly api: "us1.app.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "jpn";
                readonly label: "Japan";
                readonly hosts: {
                    readonly api: "app.jpn.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "app.au.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "segment_id";
            readonly label: "Segment ID";
            readonly placeholder: "fixture-segment";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Copy the ID of a shared segment from its Pendo URL.";
        }];
        readonly credentials: {
            readonly integration_key: {
                readonly type: "secret";
                readonly label: "Pendo read-only integration key";
                readonly permissions: "A read-only integration key can read data for all applications in its subscription.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Integration key";
                    readonly secret: true;
                    readonly help: "As a subscription admin, go to Settings, Integrations, Integration Keys and create a key with write access disabled.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "integration_key";
                    readonly send: {
                        readonly header: "x-pendo-integration-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /segment/{segment_id}";
                    readonly response_fields: readonly ["id", "name"];
                    readonly examples: readonly [{
                        readonly credential: "integration_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly region: "eu";
                            readonly segment_id: "fixture-segment";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://app.eu.pendo.io/api/v1/segment/fixture-segment";
                        };
                        readonly auth_headers: {
                            readonly "x-pendo-integration-key": "fixture";
                        };
                        readonly action: "get_segment";
                        readonly response: {
                            readonly body: {
                                readonly id: "fixture-segment";
                                readonly name: "Fixture";
                                readonly shared: true;
                            };
                            readonly account: null;
                        };
                        readonly rejected_settings: readonly [{
                            readonly setting: "region";
                            readonly value: "other.example";
                        }, {
                            readonly setting: "segment_id";
                            readonly value: "../segment";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_segment";
                    readonly request: "GET /segment/{segment_id}";
                    readonly summary: "Read the selected Pendo segment and its configuration.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://engageapi.pendo.io/"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://engageapi.pendo.io/", "https://support.pendo.io/hc/en-us/articles/9491198203547-Pendo-integration-keys"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_only_key_receipt";
            readonly detail: "Verify the selected segment with a subscription-admin-issued read-only key at its assigned environment.";
        }];
    };
};
export default _default;
