declare const _default: {
    readonly format: 1;
    readonly id: "new-relic";
    readonly name: "New Relic";
    readonly reference: {
        readonly domain: "newrelic.com";
        readonly categories: readonly ["monitoring"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "New Relic account region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US data center";
                readonly hosts: {
                    readonly api: "api.newrelic.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European data center";
                readonly hosts: {
                    readonly api: "api.eu.newrelic.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "jp";
                readonly label: "Japan data center";
                readonly hosts: {
                    readonly api: "api.jp.newrelic.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly user_key: {
                readonly type: "secret";
                readonly label: "New Relic user API key";
                readonly permissions: "Use a user key for the selected New Relic region. The key has its user's access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User API key";
                    readonly secret: true;
                    readonly help: "In the selected region, open the API keys page and copy a User key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "graphql";
                readonly base_url: "https://{region.api}";
                readonly url: "https://api.newrelic.com/graphql";
                readonly accepts: readonly [{
                    readonly credential: "user_key";
                    readonly send: {
                        readonly header: "Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /graphql";
                    readonly body: {
                        readonly query: "{ actor { user { id } } }";
                    };
                    readonly account: "{data.actor.user.id}";
                    readonly response_fields: readonly ["data.actor.user.id"];
                    readonly examples: readonly [{
                        readonly credential: "user_key";
                        readonly credential_values: {
                            readonly token: "fixture-key";
                        };
                        readonly settings: {
                            readonly region: "eu";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.eu.newrelic.com/graphql";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly query: "{ actor { user { id } } }";
                            };
                        };
                        readonly auth_headers: {
                            readonly "Api-Key": "fixture-key";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly actor: {
                                        readonly user: {
                                            readonly id: 1234;
                                        };
                                    };
                                };
                            };
                            readonly account: "1234";
                        };
                        readonly refused_responses: readonly [{
                            readonly data: {
                                readonly actor: {
                                    readonly user: null;
                                };
                            };
                        }, {
                            readonly errors: readonly [{
                                readonly message: "Not authorized";
                            }];
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "region";
                            readonly value: "another.example";
                        }];
                    }];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.newrelic.com/docs/apis/nerdgraph/get-started/introduction-new-relic-nerdgraph/", "https://docs.newrelic.com/docs/apis/nerdgraph/get-started/nerdgraph-explorer/", "https://docs.newrelic.com/docs/new-relic-solutions/build-nr-ui/sdk-component/query-and-storage/nerdgraphquery/"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.newrelic.com/docs/apis/nerdgraph/get-started/introduction-new-relic-nerdgraph/", "https://docs.newrelic.com/docs/apis/intro-apis/new-relic-api-keys/"];
                readonly quote: "user keys";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.new_relic_region_user";
            readonly detail: "Verify the fixed actor user query with an owner-issued user key in its account region.";
        }];
    };
};
export default _default;
