declare const _default: {
    readonly format: 1;
    readonly id: "azure-ai-foundry";
    readonly name: "Microsoft Foundry";
    readonly reference: {
        readonly domain: "azure.microsoft.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "subscription_id";
            readonly label: "Azure subscription ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the subscription ID for the intended project.";
        }, {
            readonly id: "resource_group";
            readonly label: "Azure resource group";
            readonly pattern: "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$";
            readonly help: "Enter the name of the resource group that contains the Foundry account.";
        }, {
            readonly id: "account_name";
            readonly label: "Foundry account name";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$";
            readonly help: "Use the resource name from Azure, rather than the resource's endpoint.";
        }, {
            readonly id: "project_name";
            readonly label: "Foundry project name";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$";
            readonly help: "Use the child project's resource name from the same Foundry account.";
        }];
        readonly credentials: {
            readonly arm_access_token: {
                readonly type: "secret";
                readonly label: "Azure Resource Manager access token";
                readonly permissions: "Use a Microsoft Entra token for Azure Resource Manager in the public Azure cloud. Grant Microsoft.CognitiveServices/accounts/projects/read at the selected project's resource scope. The check reads one project and returns its Azure resource ID.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Resource Manager access token";
                    readonly secret: true;
                    readonly help: "Use an unexpired Azure Resource Manager access token, without the Bearer prefix.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/projects/get?view=rest-microsoftfoundry-accountmanagement-2025-06-01";
                readonly base_url: "https://management.azure.com";
                readonly accepts: readonly [{
                    readonly credential: "arm_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.CognitiveServices/accounts/{account_name}/projects/{project_name}?api-version=2025-06-01";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id", "name", "type"];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/projects/get?view=rest-microsoftfoundry-accountmanagement-2025-06-01", "https://learn.microsoft.com/en-us/azure/role-based-access-control/permissions/ai-machine-learning", "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/manage-resources-rest", "https://learn.microsoft.com/en-us/cli/azure/account#az-account-get-access-token"];
                readonly quote: "Microsoft.CognitiveServices/accounts/projects/read";
            };
            readonly data_plane: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/azure/ai-foundry/concepts/authentication-authorization-foundry", "https://learn.microsoft.com/en-us/azure/ai-foundry/reference/foundry-project"];
                readonly quote: "https://ai.azure.com/.default";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/event-grid/event-schema-resource-groups", "https://learn.microsoft.com/en-us/azure/event-grid/secure-webhook-delivery"];
                readonly quote: "Microsoft.Resources.ResourceWriteSuccess";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/toolbox", "https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/tools/foundry-toolbox", "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/tool-authentication"];
                readonly quote: "/mcp?api-version=v1";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.foundry_owner_arm_project_receipt";
            readonly detail: "The ARM subscription list returned 401 anonymously. The documented example project route returned SubscriptionNotFound for its example subscription. An owner-authorized receipt remains pending. The full payload may include project endpoints, identity metadata, tags and system data. No named read exposes that payload.";
        }, {
            readonly surface: "api";
            readonly needs: "api.foundry_data_plane_and_cloud_scope";
            readonly detail: "Foundry project and agent APIs use a separate Entra audience, commonly https://ai.azure.com/.default, and distinct role grants. API-key support is capability-specific. Inference, project data, sovereign cloud hosts and private network access remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.foundry_project_event_grid_delivery";
            readonly detail: "Azure Resource Manager write notifications can flow through a resource-group or subscription Event Grid topic. That subscription needs separately qualified delivery authentication, a filter for the intended project and owner lifecycle verification.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.foundry_toolbox_owner_scope_and_query";
            readonly detail: "An owner configures a Toolbox on a Foundry project. Its consumer MCP endpoint uses a fixed api-version=v1 query and a Foundry-audience Entra token. The current MCP URL builder rejects query parameters. The endpoint and available read or write tools depend on the owner's project and selected Toolbox version. Authentication, tool access and private routing remain unqualified.";
        }];
    };
};
export default _default;
