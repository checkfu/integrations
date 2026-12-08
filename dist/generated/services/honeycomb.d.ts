declare const _default: {
    readonly format: 1;
    readonly id: "honeycomb";
    readonly name: "Honeycomb";
    readonly reference: {
        readonly domain: "honeycomb.io";
        readonly categories: readonly ["monitoring", "analytics"];
        readonly credentials: {
            readonly configuration_key: {
                readonly type: "secret";
                readonly label: "Honeycomb configuration API key";
                readonly permissions: "Use a configuration key for the intended environment. The auth endpoint reads metadata and the grants on that key.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Configuration API key";
                    readonly secret: true;
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Honeycomb MCP";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.";
                readonly client: {
                    readonly setup: readonly ["Choose the same region as your Honeycomb team and complete browser consent."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Honeycomb region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.honeycomb.io";
                    readonly mcp: "mcp.honeycomb.io";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.eu1.honeycomb.io";
                    readonly mcp: "mcp.eu1.honeycomb.io";
                };
            }];
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.honeycomb.io/api/openapi-public.yaml";
                readonly base_url: "https://{region.api}";
                readonly accepts: readonly [{
                    readonly credential: "configuration_key";
                    readonly send: {
                        readonly header: "X-Honeycomb-Team";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /1/auth";
                    readonly expect: {
                        readonly type: "configuration";
                    };
                    readonly account: "{team.slug}";
                };
                readonly actions: readonly [{
                    readonly name: "get_key_permissions";
                    readonly request: "GET /1/auth";
                    readonly summary: "Read the presented configuration key's grants, team, and environment metadata.";
                }];
            };
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.honeycomb.io/api/openapi-public.yaml", "https://docs.honeycomb.io/api/introduction"];
                readonly quote: "X-Honeycomb-Team";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.honeycomb.io/integrations/mcp/configuration-guide", "https://mcp.honeycomb.io/.well-known/oauth-protected-resource/mcp", "https://mcp.eu1.honeycomb.io/.well-known/oauth-protected-resource/mcp", "https://ui.honeycomb.io/.well-known/oauth-authorization-server", "https://ui.eu1.honeycomb.io/.well-known/oauth-authorization-server"];
                readonly quote: "https://mcp.eu1.honeycomb.io/mcp";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.honeycomb_owner_key";
            readonly detail: "Confirm the auth response using a configuration key in its regional API. Classic keys return blank environment names and slugs.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.honeycomb_owner_consent";
            readonly detail: "Confirm browser consent and the approved team for the selected region. Headless management keys have different permissions.";
        }];
    };
};
export default _default;
