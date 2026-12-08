declare const _default: {
    readonly format: 1;
    readonly id: "crunchbase";
    readonly name: "Crunchbase";
    readonly reference: {
        readonly domain: "crunchbase.com";
        readonly categories: readonly ["analytics", "sales"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Crunchbase REST API key";
                readonly permissions: "Use a current REST API package that allows organization lookups. The key's licensed fields determine which data you can read.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "REST API key";
                    readonly secret: true;
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Crunchbase MCP";
                readonly discover: "https://mcp.crunchbase.com";
                readonly registration: "client_id_document";
                readonly permissions: "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.";
                readonly client: {
                    readonly setup: readonly ["Use a client with a published Client ID Metadata Document and complete the browser consent flow.", "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://data.crunchbase.com/reference/getorganization";
                readonly base_url: "https://api.crunchbase.com/v4/data";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-cb-user-key";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /entities/organizations/crunchbase?field_ids=identifier";
                    readonly expect: {
                        readonly "properties.identifier.permalink": "crunchbase";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_organization_summary";
                    readonly request: "GET /entities/organizations/{entity_id}?field_ids=identifier,short_description,website_url";
                    readonly summary: "Read the identifier, description, and website of a single licensed organization record.";
                    readonly input: {
                        readonly entity_id: {
                            readonly type: "string";
                            readonly description: "Organization UUID or permalink.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.crunchbase.com";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://data.crunchbase.com/docs/api-essentials", "https://data.crunchbase.com/docs/make-your-first-api-request", "https://data.crunchbase.com/reference/getorganization", "https://data.crunchbase.com/docs/basic-apis"];
                readonly quote: "X-cb-user-key";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://data.crunchbase.com/docs/building-a-crunchbase-mcp-integration", "https://data.crunchbase.com/docs/mcp-overview", "https://data.crunchbase.com/docs/welcome-to-crunchbase-data", "https://mcp.crunchbase.com/.well-known/oauth-authorization-server", "https://mcp.crunchbase.com/.well-known/oauth-protected-resource", "https://www.crunchbase.com/.well-known/oauth-authorization-server"];
                readonly quote: "Dynamic Client Registration (DCR) is not supported.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.crunchbase_owner_key";
            readonly detail: "Confirm organization lookup with a current REST key. Legacy Basic keys use a different base path and are not configured here.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.crunchbase_owner_consent";
            readonly detail: "Complete browser consent with a Crunchbase account and check one read and token refresh.";
        }];
    };
};
export default _default;
