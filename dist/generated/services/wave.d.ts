declare const _default: {
    readonly format: 1;
    readonly id: "wave";
    readonly name: "Wave";
    readonly reference: {
        readonly domain: "waveapps.com";
        readonly categories: readonly ["accounting"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Wave access token";
                readonly permissions: "Use a token for an authorized Wave business. OAuth tokens need business:read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Wave access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "graphql";
                readonly url: "https://developer.waveapps.com/hc/en-us/articles/50682329964564-4-Making-API-calls";
                readonly base_url: "https://gql.waveapps.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://gql.waveapps.com/graphql/public";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly query: "query { businesses(page: 1, pageSize: 1) { edges { node { id } } } }";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly businesses: {
                                        readonly edges: readonly [{
                                            readonly node: {
                                                readonly id: "fixture-business";
                                            };
                                        }];
                                    };
                                };
                            };
                            readonly account: "fixture-business";
                        };
                        readonly refused_responses: readonly [{
                            readonly data: null;
                            readonly errors: readonly [{
                                readonly message: "Not authorized";
                            }];
                        }, {
                            readonly data: {
                                readonly businesses: {
                                    readonly edges: readonly [];
                                };
                            };
                        }];
                    }];
                    readonly request: "POST /graphql/public";
                    readonly body: {
                        readonly query: "query { businesses(page: 1, pageSize: 1) { edges { node { id } } } }";
                    };
                    readonly account: "{data.businesses.edges.0.node.id}";
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.waveapps.com/hc/en-us/articles/50682329964564-4-Making-API-calls", "https://developer.waveapps.com/hc/en-us/articles/360019968212-API-Reference", "https://developer.waveapps.com/hc/en-us/articles/360032818132-OAuth-Scopes"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.wave_owner_business_receipt";
            readonly detail: "Verify a scoped owner token and an insufficient-scope token against a test business.";
        }, {
            readonly surface: "api";
            readonly needs: "api.wave_fixed_document_action";
            readonly detail: "A named Wave action needs a fixed GraphQL document enforced by the governed tool runtime.";
        }];
    };
};
export default _default;
