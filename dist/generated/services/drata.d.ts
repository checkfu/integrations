declare const _default: {
    readonly format: 1;
    readonly id: "drata";
    readonly name: "Drata";
    readonly reference: {
        readonly domain: "drata.com";
        readonly categories: readonly ["it-service-management"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Drata region";
            readonly help: "Use the region that hosts the Drata account.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "North America";
                readonly hosts: {
                    readonly api: "public-api.drata.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "Europe";
                readonly hosts: {
                    readonly api: "public-api.eu.drata.com";
                };
            }, {
                readonly value: "apac";
                readonly label: "Asia-Pacific";
                readonly hosts: {
                    readonly api: "public-api.apac.drata.com";
                };
            }];
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Drata API key";
                readonly permissions: "Give the key the List Workspaces permission. The declared read accesses workspace metadata in the key's account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a key in Drata's API Keys settings and copy it at creation.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.drata.com/openapi/reference/v2/tag/Workspaces/";
                readonly base_url: "https://{region.api}/public/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /workspaces?size=1";
                    readonly response_fields: readonly ["data"];
                };
                readonly actions: readonly [{
                    readonly name: "list_workspaces";
                    readonly request: "GET /workspaces?size=20";
                    readonly summary: "Read up to twenty accessible Drata workspaces and their metadata.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.drata.com/developer-portal/v2/recipes/create-an-api-key/", "https://developers.drata.com/openapi/reference/v2/overview/"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.drata.com/api-docs/", "https://developers.drata.com/openapi/reference/v2/tag/Workspaces/"];
                readonly quote: "Requires Workspaces: List Workspaces permission.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.drata.com/developer-portal/v2/mcp-server/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.drata_owner_read_receipt";
            readonly detail: "A positive workspace list requires an owner-issued key with permission in the chosen region.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.drata_client_credentials";
            readonly detail: "Regional endpoints use the vendor's OAuth client setup. Registration and owner consent still need verification.";
        }];
    };
};
export default _default;
