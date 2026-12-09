declare const _default: {
    readonly format: 1;
    readonly id: "zoho-projects";
    readonly name: "Zoho Projects";
    readonly reference: {
        readonly domain: "zoho.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://projects.zoho.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v3.1/portals";
                    readonly response_fields: readonly ["portals"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://projects.zoho.com/api/v3.1/portals";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly portals: readonly [{
                                    readonly id: "42";
                                    readonly name: "Example portal";
                                    readonly environment: "production";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_portals";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_portals";
                    readonly request: "GET /api/v3.1/portals";
                    readonly summary: "Read the portals available to the current Zoho Projects user.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a US data center access token with the ZohoProjects.portals.READ scope.";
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
                readonly from: readonly ["https://projects.zoho.com/api-docs/portals"];
                readonly quote: "Get All Portals with Details";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential.";
        }];
    };
};
export default _default;
