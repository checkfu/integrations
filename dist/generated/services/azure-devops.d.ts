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
                readonly permissions: "Use a short-lived organization-scoped token with Project and Team read access (vso.project). Polling work item revisions also needs Work Items read (vso.work). The current user needs access to the project.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In Azure DevOps, open User settings, Personal access tokens. Select the intended organization and grant Project and Team read access. Add Work Items read if you will poll work item revisions.";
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
            readonly poll: readonly [{
                readonly id: "work_item_revisions";
                readonly summary: "Read new work item revisions in one Azure DevOps project. The request includes the changed time, work item type and state.";
                readonly credential: "personal_access_token";
                readonly request: "GET /{project}/_apis/wit/reporting/workItemRevisions";
                readonly inputs: readonly [{
                    readonly id: "project";
                    readonly label: "Project name or ID";
                    readonly help: "The project name or UUID from Azure DevOps. The personal access token also needs Work Items read.";
                    readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_. -]{0,63}$";
                }];
                readonly query: {
                    readonly "api-version": "7.1";
                    readonly fields: "System.ChangedDate,System.WorkItemType,System.State";
                    readonly $maxPageSize: 25;
                };
                readonly page_size_parameter: "$maxPageSize";
                readonly items: "values";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: readonly ["fields", "System.ChangedDate"];
                };
                readonly cursor: {
                    readonly kind: "opaque";
                    readonly initial_parameter: "startDateTime";
                    readonly initial_unit: "iso";
                    readonly parameter: "continuationToken";
                    readonly token_link_field: "nextLink";
                    readonly end_field: "isLastBatch";
                };
                readonly examples: readonly [{
                    readonly source: "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions/read-reporting-revisions-get?view=azure-devops-rest-7.1";
                    readonly inputs: {
                        readonly project: "Fabrikam-Fiber-Git";
                    };
                    readonly settings: {
                        readonly organization: "fabrikam";
                    };
                    readonly host: "dev.azure.com";
                    readonly request: {
                        readonly url: "https://dev.azure.com/fabrikam/Fabrikam-Fiber-Git/_apis/wit/reporting/workItemRevisions?api-version=7.1&fields=System.ChangedDate%2CSystem.WorkItemType%2CSystem.State&%24maxPageSize=25&startDateTime=2015-06-23T18%3A25%3A17.000Z";
                    };
                    readonly start: "2015-06-23T18:25:17Z";
                    readonly body: {
                        readonly values: readonly [{
                            readonly id: 3;
                            readonly rev: 8;
                            readonly fields: {
                                readonly "System.ChangedDate": "2015-06-23T18:25:16.137Z";
                            };
                        }];
                        readonly nextLink: "https://dev.azure.com/fabrikam/Fabrikam-Fiber-Git/_apis/wit/reporting/workItemRevisions?continuationToken=813;350;1&includeIdentityRef=true&api-version=2.0";
                        readonly isLastBatch: true;
                    };
                }];
            }];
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
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions/read-reporting-revisions-get?view=azure-devops-rest-7.1", "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions?view=azure-devops-rest-7.1"];
                readonly quote: "Project-scoped requests will only return work item revisions from the specified project.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.azure_devops_owner_revisions_receipt";
            readonly detail: "Microsoft's response example is scoped to a project in the fixture. A live project receipt needs a personal access token that can read work items and a subsequent continuation page.";
        }, {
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
