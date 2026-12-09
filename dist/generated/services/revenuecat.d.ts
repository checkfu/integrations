declare const _default: {
    readonly format: 1;
    readonly id: "revenuecat";
    readonly name: "RevenueCat";
    readonly reference: {
        readonly domain: "revenuecat.com";
        readonly categories: readonly ["payments", "analytics"];
        readonly credentials: {
            readonly developer_key: {
                readonly type: "secret";
                readonly label: "RevenueCat v2 developer API key";
                readonly permissions: "Grant project_configuration:projects:read and limit the key to the intended projects.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Developer API key";
                    readonly secret: true;
                    readonly help: "Create a developer API key for REST API v2 in RevenueCat. Its access also follows your collaborator permissions.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.revenuecat.com/docs/api-v2/project";
                readonly base_url: "https://api.revenuecat.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "developer_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /projects?limit=1";
                    readonly expect: {
                        readonly object: "list";
                    };
                    readonly response_fields: readonly ["items", "url"];
                    readonly examples: readonly [{
                        readonly credential: "developer_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.revenuecat.com/v2/projects?limit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly object: "list";
                                readonly items: readonly [];
                                readonly next_page: null;
                                readonly url: "/v2/projects";
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_project";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_project";
                    readonly request: "GET /projects?limit=1";
                    readonly summary: "Read the first accessible project's ID, name, creation time and icon URLs.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.revenuecat.com/docs/api-v2/project"];
                readonly quote: "project_configuration:projects:read";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.revenuecat.com/docs/api-v2.md", "https://www.revenuecat.com/docs/welcome/authentication"];
                readonly quote: "Authorization: Bearer YOUR_REVENUECAT_API_KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.revenuecat_owner_first_project";
            readonly detail: "Verify the first-project receipt with an owner-approved developer key scoped to the intended projects. An empty list is a valid receipt.";
        }];
    };
};
export default _default;
