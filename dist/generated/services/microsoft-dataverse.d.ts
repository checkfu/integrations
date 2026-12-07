declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-dataverse";
    readonly name: "Microsoft Dynamics 365 (Dataverse)";
    readonly reference: {
        readonly domain: "dynamics.com";
        readonly categories: readonly ["crm"];
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "Dataverse Web API hostname";
            readonly placeholder: "example.api.crm.dynamics.com";
            readonly help: "Copy the Web API hostname from Developer resources in the Power Apps environment settings.";
            readonly pattern: "^[a-zA-Z0-9-]+\\.api\\.";
            readonly host: {
                readonly suffixes: readonly ["api.crm.dynamics.com", "api.crm2.dynamics.com", "api.crm3.dynamics.com", "api.crm4.dynamics.com", "api.crm5.dynamics.com", "api.crm6.dynamics.com", "api.crm7.dynamics.com", "api.crm8.dynamics.com", "api.crm11.dynamics.com", "api.crm12.dynamics.com", "api.crm14.dynamics.com", "api.crm15.dynamics.com", "api.crm16.dynamics.com", "api.crm17.dynamics.com", "api.crm19.dynamics.com", "api.crm20.dynamics.com", "api.crm21.dynamics.com", "api.crm22.dynamics.com"];
            };
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Dataverse access token";
                readonly permissions: "Use a Microsoft Entra access token issued for this environment. API calls use the Dataverse permissions of the signed-in user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{api_host}/api/data/v9.2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "OData-Version": "4.0";
                    readonly "OData-MaxVersion": "4.0";
                };
                readonly check: {
                    readonly request: "GET /WhoAmI";
                    readonly account: "{OrganizationId}/{UserId}";
                };
                readonly actions: readonly [{
                    readonly name: "list_accounts";
                    readonly request: "GET /accounts?$select=accountid,name&$top=10";
                    readonly summary: "List up to ten accounts visible to the signed-in user.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth"];
                readonly quote: "For a confidential client, use a scope of \"<environment-url>/.default\".";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors#web-api-url-and-versions", "https://learn.microsoft.com/en-us/power-platform/admin/new-datacenter-regions", "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-functions#functions-that-have-no-parameters", "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/reference/whoamiresponse", "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/reference/account"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-other-clients#connect-using-the-remote-endpoint"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook#authentication-options"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "oauth.tenant_scope";
            readonly detail: "Managed sign-in needs a tenant authority and a scope derived from the environment URL.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.environment_app";
            readonly detail: "Remote MCP needs the environment's app hostname and an explicitly approved Dynamics CRM client.";
        }, {
            readonly surface: "events";
            readonly needs: "events.shared_token";
            readonly detail: "Dataverse webhooks authenticate with an endpoint-selected header or query value.";
        }, {
            readonly surface: "api";
            readonly needs: "api.sovereign_regions";
            readonly detail: "This hostname rule covers commercial Dataverse environments. Sovereign and legacy domains require separate qualification.";
        }];
    };
};
export default _default;
