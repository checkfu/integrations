declare const _default: {
    readonly format: 1;
    readonly id: "azure-devops";
    readonly name: "Azure DevOps";
    readonly reference: {
        readonly domain: "dev.azure.com";
        readonly categories: readonly ["code-hosting", "ci-cd"];
        readonly settings: readonly [{
            readonly id: "organization";
            readonly label: "Azure DevOps organization";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9-]{0,47}[A-Za-z0-9]$|^[A-Za-z0-9]$";
            readonly help: "Enter the Azure DevOps Services organization name after dev.azure.com in its URL.";
        }];
        readonly credentials: {
            readonly personal_access_token: {
                readonly type: "secret";
                readonly label: "Organization-scoped Azure DevOps personal access token";
                readonly permissions: "Use a short-lived organization-scoped token with Project and Team read access (vso.project). The current user still needs permission to see the projects.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In Azure DevOps, open User settings, Personal access tokens. Select the intended organization and grant Project and Team read access.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://dev.azure.com/{organization}";
                readonly url: "https://learn.microsoft.com/en-us/rest/api/azure/devops/core/projects/list?view=azure-devops-rest-7.1";
                readonly accepts: readonly [{
                    readonly credential: "personal_access_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /_apis/projects?$top=1&api-version=7.1";
                    readonly response_fields: readonly ["count", "value"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_project";
                    readonly request: "GET /_apis/projects?$top=1&api-version=7.1";
                    readonly summary: "Read the first accessible project's metadata in the configured Azure DevOps organization.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate", "https://learn.microsoft.com/en-us/azure/devops/organizations/settings/naming-restrictions"];
                readonly quote: "Create an organization-scoped PAT with only the required scopes";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/azure/devops/core/projects/list?view=azure-devops-rest-7.1", "https://learn.microsoft.com/en-us/azure/devops/integrate/concepts/rest-api-versioning"];
                readonly quote: "Get all projects in the organization that the authenticated user has access to.";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/devops/integrate/get-started/authentication/entra-oauth", "https://learn.microsoft.com/en-us/azure/devops/integrate/get-started/authentication/azure-devops-oauth"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops", "https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server-troubleshooting?view=azure-devops", "https://github.com/microsoft/azure-devops-mcp"];
                readonly quote: "Personal access tokens (PATs) aren't supported for the remote server.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/devops/service-hooks/services/webhooks?view=azure-devops", "https://learn.microsoft.com/en-us/azure/devops/service-hooks/events?view=azure-devops", "https://learn.microsoft.com/en-us/rest/api/azure/devops/hooks/subscriptions/create?view=azure-devops-rest-7.1"];
                readonly quote: "Service hooks";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.azure_devops_owner_pat_and_openapi_selection";
            readonly detail: "Unauthenticated project list requests against the public dnceng and dotnet organizations redirected to sign-in. The catalog fixes the project limit to one and requires a project-list JSON receipt. Owner credential validation and a separate OpenAPI import remain pending.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.azure_devops_entra_web_client";
            readonly detail: "Microsoft recommends Microsoft Entra OAuth for new Azure DevOps applications. Consent, the registered redirect, and an authenticated Azure DevOps audience token need owner qualification.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.azure_devops_entra_remote_client";
            readonly detail: "Microsoft documents https://mcp.dev.azure.com/{organization} for an Azure DevOps Services organization backed by Microsoft Entra. Microsoft documents manual app registration for selected clients and says Entra does not support the required dynamic registration for other clients. Remote MCP consent and tool access remain unverified. The separate local server supports a PAT or Microsoft Entra authentication.";
        }, {
            readonly surface: "events";
            readonly needs: "events.azure_devops_service_hook_delivery";
            readonly detail: "Azure DevOps Service Hooks registers per-project subscriptions and delivers JSON to a webhook. Microsoft documents optional Basic authentication over HTTPS. Signed payload identity and a registered and revoked delivery journey remain unverified.";
        }];
    };
};
export default _default;
