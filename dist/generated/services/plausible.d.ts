declare const _default: {
    readonly format: 1;
    readonly id: "plausible";
    readonly name: "Plausible Analytics";
    readonly reference: {
        readonly domain: "plausible.io";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly sites_key: {
                readonly type: "secret";
                readonly label: "Plausible Sites API key";
                readonly permissions: "Use a Sites API key issued for the selected team on an eligible Enterprise plan.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Sites API key";
                    readonly secret: true;
                    readonly help: "Select the team, then open Settings and API Keys to issue a Sites API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://plausible.io/docs/sites-api";
                readonly base_url: "https://plausible.io/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "sites_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /sites?limit=1";
                    readonly response_fields: readonly ["sites", "meta.limit"];
                    readonly examples: readonly [{
                        readonly credential: "sites_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://plausible.io/api/v1/sites?limit=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly sites: readonly [];
                                readonly meta: {
                                    readonly limit: 1;
                                    readonly before: null;
                                    readonly after: null;
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_site";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_site";
                    readonly request: "GET /sites?limit=1";
                    readonly summary: "Read the first accessible site domain and timezone with the page metadata.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://plausible.io/docs/sites-api"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://plausible.io/docs/sites-api"];
                readonly quote: "Bearer Token method";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.plausible_owner_sites_page";
            readonly detail: "Verify the first-page receipt with the owner's team key. The site records are data resources, and the check does not use one as an account identity.";
        }];
    };
};
export default _default;
