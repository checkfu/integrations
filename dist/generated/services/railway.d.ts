declare const _default: {
    readonly format: 1;
    readonly id: "railway";
    readonly name: "Railway";
    readonly reference: {
        readonly domain: "railway.com";
        readonly categories: readonly ["hosting"];
        readonly surfaces: {
            readonly api: {
                readonly type: "graphql";
                readonly base_url: "https://backboard.railway.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /graphql/v2";
                    readonly body: {
                        readonly query: "query { me { id } }";
                    };
                    readonly account: "{data.me.id}";
                    readonly response_fields: readonly ["data.me.id"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://backboard.railway.com/graphql/v2";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly query: "query { me { id } }";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly me: {
                                        readonly id: "fixture-user";
                                    };
                                };
                            };
                            readonly account: "fixture-user";
                        };
                        readonly refused_responses: readonly [{
                            readonly data: {
                                readonly me: null;
                            };
                            readonly errors: readonly [{
                                readonly message: "Unauthorized";
                            }];
                        }];
                    }];
                };
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a Railway account token. Workspace and project tokens use different scopes and are outside this identity check.";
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
                readonly from: readonly ["https://docs.railway.com/integrations/api", "https://docs.railway.com/cli/api"];
                readonly quote: "Using an account token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.graphql_action_projection";
            readonly detail: "The credential check uses a fixed GraphQL identity query. The catalog does not project it as an OpenAPI action.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
