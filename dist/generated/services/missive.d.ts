declare const _default: {
    readonly format: 1;
    readonly id: "missive";
    readonly name: "Missive";
    readonly reference: {
        readonly domain: "missiveapp.com";
        readonly categories: readonly ["email", "messaging"];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Missive personal API token";
                readonly permissions: "Use a token from a member of an organization on the Productive or Business plan.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly help: "Open Missive preferences, then the API tab, and create a token.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://missiveapp.com/docs/developers/rest-api/endpoints#list-organizations";
                readonly base_url: "https://public.missiveapp.com";
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "user_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://public.missiveapp.com/v1/organizations?limit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly organizations: readonly [{
                                    readonly id: "00000000-0000-4000-8000-000000000000";
                                    readonly name: "Fixture";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_organization";
                    }];
                    readonly request: "GET /v1/organizations?limit=1";
                    readonly response_fields: readonly ["organizations"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_organization";
                    readonly request: "GET /v1/organizations?limit=1";
                    readonly summary: "Read the ID and name of the first organization returned for the authenticated member.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://missiveapp.com/docs/developers/rest-api/endpoints#list-organizations"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://missiveapp.com/docs/developers/rest-api/", "https://missiveapp.com/docs/administration/billing-and-plans"];
                readonly quote: "You must transmit your user token as a Bearer token in the Authorization HTTP header.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.missive_owner_organization";
            readonly detail: "Verify the one-item organization receipt with a token issued by the account owner.";
        }];
    };
};
export default _default;
