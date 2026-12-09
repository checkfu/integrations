declare const _default: {
    readonly format: 1;
    readonly id: "auth0";
    readonly name: "Auth0";
    readonly reference: {
        readonly domain: "auth0.com";
        readonly categories: readonly ["authentication"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://auth0.com/docs/oas/management/v2/management-api-oas.json";
                readonly document_base_url: "https://{tenant_domain}/api/v2";
                readonly document_operations: readonly ["tenant_settings_route"];
                readonly base_url: "https://{tenant_domain}";
                readonly accepts: readonly [{
                    readonly credential: "management_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/tenants/settings";
                    readonly name: "{friendly_name}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "tenant_domain";
            readonly label: "Auth0 tenant domain";
            readonly placeholder: "example-tenant.auth0.com";
            readonly help: "The domain of your tenant, such as example-tenant.auth0.com or, with a region, example-tenant.au.auth0.com, or a custom domain of your tenant such as login.example.com.";
            readonly host: {
                readonly suffixes: readonly ["auth0.com"];
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly management_token: {
                readonly type: "secret";
                readonly label: "Management API access token";
                readonly permissions: "Acts on the one Auth0 tenant it was issued for, with the scopes granted to it: it can call the Management API operations those scopes allow, which can include reading and changing users, applications, connections and tenant settings. Auth0 issues these tokens for a limited time, so a new one is needed when it ends.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "A Management API access token for your tenant, issued with the Management API as its audience. Auth0's dashboard offers one for testing; for production request one with a machine-to-machine application.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://auth0.com/docs/get-started/auth0-overview/create-tenants", "https://auth0.com/docs/customize/custom-domains"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://auth0.com/docs/api/management/v2", "https://auth0.com/docs/get-started/authentication-and-authorization-flow/client-credentials-flow/call-your-api-using-the-client-credentials-flow"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://auth0.com/docs/api/management/v2", "https://auth0.com/docs/api/management/v2/tenants/tenant-settings-route"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://auth0.com/docs/customize/log-streams/custom-log-streams"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://github.com/auth0/auth0-mcp-server", "https://auth0.com/docs/get-started/auth0-mcp-server"];
            };
        };
    };
};
export default _default;
