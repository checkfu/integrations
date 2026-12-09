declare const _default: {
    readonly format: 1;
    readonly id: "personio";
    readonly name: "Personio";
    readonly reference: {
        readonly domain: "personio.com";
        readonly categories: readonly ["hr"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.personio.de/v2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /persons?limit=1";
                    readonly response_fields: readonly ["_data"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.personio.de/v2/persons?limit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly _data: readonly [{
                                    readonly id: "fixture-person";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly action: "read_first_person";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_first_person";
                    readonly request: "GET /persons?limit=1";
                    readonly summary: "Read one person within the token's Personio permissions.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a Personio v2 access token with the personio:persons:read scope.";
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
                readonly from: readonly ["https://developer.personio.de/reference/get_v2-persons", "https://developer.personio.de/discuss/68d0f03ab9bae54bcbd48788"];
                readonly quote: "List persons.";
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
