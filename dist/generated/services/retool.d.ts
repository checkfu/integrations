declare const _default: {
    readonly format: 1;
    readonly id: "retool";
    readonly name: "Retool";
    readonly reference: {
        readonly domain: "retool.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Retool organization";
            readonly placeholder: "fixture";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Use the organization subdomain from your retool.com address.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{tenant}.retool.com/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users";
                    readonly response_fields: readonly ["data"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly tenant: "fixture";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://fixture.retool.com/api/v2/users";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: readonly [{
                                    readonly id: 42;
                                }];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_users";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_users";
                    readonly request: "GET /users";
                    readonly summary: "List users visible to the Retool organization token.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Retool API token";
                readonly permissions: "Use a Retool API access token for this cloud organization with Users Read access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Retool API token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.retool.com/org-users/guides/retool-api/authentication", "https://docs.retool.com/education/labs/bootcamp/lab0"];
                readonly quote: "Grants access to read Users data with the Retool API.";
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
