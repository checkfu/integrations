declare const _default: {
    readonly format: 1;
    readonly id: "iterable";
    readonly name: "Iterable";
    readonly reference: {
        readonly domain: "iterable.com";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Iterable project region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US data center";
                readonly hosts: {
                    readonly api: "api.iterable.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European data center";
                readonly hosts: {
                    readonly api: "api.eu.iterable.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly read_key: {
                readonly type: "secret";
                readonly label: "Iterable read-only project key";
                readonly permissions: "Use a read-only server key belonging to this project and its selected data center.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Read-only API key";
                    readonly secret: true;
                    readonly help: "In the selected Iterable project, open Integrations, then API Keys, and create a Read-only key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}";
                readonly accepts: readonly [{
                    readonly credential: "read_key";
                    readonly send: {
                        readonly header: "Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/channels";
                    readonly response_fields: readonly ["channels"];
                    readonly examples: readonly [{
                        readonly credential: "read_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly region: "eu";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.eu.iterable.com/api/channels";
                        };
                        readonly auth_headers: {
                            readonly "Api-Key": "fixture";
                        };
                        readonly action: "list_channels";
                        readonly response: {
                            readonly body: {
                                readonly channels: readonly [];
                            };
                            readonly account: null;
                        };
                        readonly rejected_settings: readonly [{
                            readonly setting: "region";
                            readonly value: "other.example";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_channels";
                    readonly request: "GET /api/channels";
                    readonly summary: "List the project channel IDs, names, types and delivery media.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://api.iterable.com/api-docs", "https://support.iterable.com/hc/en-us/articles/204780579-Iterable-API-Endpoints-and-Sample-Payloads"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.iterable.com/hc/en-us/articles/360043464871-API-Keys", "https://support.iterable.com/hc/en-us/articles/17572750887444-Iterable-s-European-Data-Center-EDC"];
                readonly quote: "the API key must be provided as an HTTP request header";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.iterable_owner_channel_read";
            readonly detail: "Verify an owner-issued read-only key against the channels response in its own region.";
        }];
    };
};
export default _default;
