declare const _default: {
    readonly format: 1;
    readonly id: "clockify";
    readonly name: "Clockify";
    readonly reference: {
        readonly domain: "clockify.me";
        readonly categories: readonly ["productivity"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Clockify API key";
                readonly permissions: "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate the key in your Clockify profile's API settings. Send it as the value of X-Api-Key.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Clockify API data region";
            readonly help: "Select the data region of the workspace for REST API requests.";
            readonly default: "global";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly api: "api.clockify.me";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU (Germany)";
                readonly hosts: {
                    readonly api: "euc1.clockify.me";
                };
            }, {
                readonly value: "us";
                readonly label: "USA";
                readonly hosts: {
                    readonly api: "use2.clockify.me";
                };
            }, {
                readonly value: "uk";
                readonly label: "UK";
                readonly hosts: {
                    readonly api: "euw2.clockify.me";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "apse2.clockify.me";
                };
            }];
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/api/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user?include-memberships=false";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_active_projects";
                    readonly request: "GET /workspaces/{workspace_id}/projects?archived=false&page=1&page-size=5";
                    readonly summary: "Read up to five active projects visible to the API key in the workspace.";
                    readonly input: {
                        readonly workspace_id: {
                            readonly type: "string";
                            readonly description: "The Clockify workspace ID.";
                            readonly required: true;
                            readonly in: "path";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://api.clockify.me/mcp-server/mcp";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://clockify.me/help/getting-started/clockify-api-overview", "https://clockify.me/help/administration/api-webhook-settings"];
                readonly quote: "API actions follow the same permission model as the Clockify UI.";
            };
            readonly api_header: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.clockify.me/"];
                readonly quote: "X-Api-Key";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.clockify.me/"];
            };
            readonly subdomains: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.clockify.me/", "https://clockify.me/help/troubleshooting/general-api-troubleshooting/api-base-endpoint-for-subdomain-data-region-users"];
                readonly quote: "Profile Settings that will work specifically for that workspace.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.clockify.me/", "https://clockify.me/help/administration/api-webhook-settings"];
                readonly quote: "as it will always be present in the header.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://clockify.me/help/integrations-and-add-ons/use-clockify-mcp-server-to-connect-to-ai-agent"];
                readonly quote: "x-api-key: API_KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.subdomain_endpoints";
            readonly detail: "The vendor documents workspace subdomain URLs and workspace-specific keys. This definition uses the fixed hosts for the documented REST data regions.";
        }, {
            readonly surface: "api";
            readonly needs: "api.openapi_description";
            readonly detail: "Clockify embeds an OpenAPI description in its API reference. A standalone vendor document remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.signed_fixture";
            readonly detail: "The API describes a token returned by webhook creation that appears in a delivery header. The console offers a signing secret reset. The delivery header name, its relation to the console secret, and a vendor-authenticated fixture remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.region_header";
            readonly detail: "The catalog connection uses X-Api-Key with the default region. Clockify documents an additional region header for workspaces hosted in other data regions.";
        }];
    };
};
export default _default;
