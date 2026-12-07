export default {
    "format": 1,
    "id": "azure-ai-foundry",
    "name": "Microsoft Foundry",
    "reference": {
        "domain": "azure.microsoft.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "subscription_id",
                "label": "Azure subscription ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the subscription ID for the intended project."
            },
            {
                "id": "resource_group",
                "label": "Azure resource group",
                "pattern": "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$",
                "help": "Enter the name of the resource group that contains the Foundry account."
            },
            {
                "id": "account_name",
                "label": "Foundry account name",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$",
                "help": "Use the resource name from Azure, rather than the resource's endpoint."
            },
            {
                "id": "project_name",
                "label": "Foundry project name",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$",
                "help": "Use the child project's resource name from the same Foundry account."
            }
        ],
        "credentials": {
            "arm_access_token": {
                "type": "secret",
                "label": "Azure Resource Manager access token",
                "permissions": "Use a Microsoft Entra token for Azure Resource Manager in the public Azure cloud. Grant Microsoft.CognitiveServices/accounts/projects/read at the selected project's resource scope. The check reads one project and returns its Azure resource ID.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Resource Manager access token",
                        "secret": true,
                        "help": "Use an unexpired Azure Resource Manager access token, without the Bearer prefix."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/projects/get?view=rest-microsoftfoundry-accountmanagement-2025-06-01",
                "base_url": "https://management.azure.com",
                "accepts": [
                    {
                        "credential": "arm_access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.CognitiveServices/accounts/{account_name}/projects/{project_name}?api-version=2025-06-01",
                    "account": "{id}",
                    "response_fields": [
                        "id",
                        "name",
                        "type"
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/projects/get?view=rest-microsoftfoundry-accountmanagement-2025-06-01",
                    "https://learn.microsoft.com/en-us/azure/role-based-access-control/permissions/ai-machine-learning",
                    "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/manage-resources-rest",
                    "https://learn.microsoft.com/en-us/cli/azure/account#az-account-get-access-token"
                ],
                "quote": "Microsoft.CognitiveServices/accounts/projects/read"
            },
            "data_plane": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/azure/ai-foundry/concepts/authentication-authorization-foundry",
                    "https://learn.microsoft.com/en-us/azure/ai-foundry/reference/foundry-project"
                ],
                "quote": "https://ai.azure.com/.default"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/event-grid/event-schema-resource-groups",
                    "https://learn.microsoft.com/en-us/azure/event-grid/secure-webhook-delivery"
                ],
                "quote": "Microsoft.Resources.ResourceWriteSuccess"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/toolbox",
                    "https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/tools/foundry-toolbox",
                    "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/tool-authentication"
                ],
                "quote": "/mcp?api-version=v1"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.foundry_owner_arm_project_receipt",
                "detail": "The ARM subscription list returned 401 anonymously. The documented example project route returned SubscriptionNotFound for its example subscription. An owner-authorized receipt remains pending. The full payload may include project endpoints, identity metadata, tags and system data. No named read exposes that payload."
            },
            {
                "surface": "api",
                "needs": "api.foundry_data_plane_and_cloud_scope",
                "detail": "Foundry project and agent APIs use a separate Entra audience, commonly https://ai.azure.com/.default, and distinct role grants. API-key support is capability-specific. Inference, project data, sovereign cloud hosts and private network access remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.foundry_project_event_grid_delivery",
                "detail": "Azure Resource Manager write notifications can flow through a resource-group or subscription Event Grid topic. That subscription needs separately qualified delivery authentication, a filter for the intended project and owner lifecycle verification."
            },
            {
                "surface": "mcp",
                "needs": "mcp.foundry_toolbox_owner_scope_and_query",
                "detail": "An owner configures a Toolbox on a Foundry project. Its consumer MCP endpoint uses a fixed api-version=v1 query and a Foundry-audience Entra token. The current MCP URL builder rejects query parameters. The endpoint and available read or write tools depend on the owner's project and selected Toolbox version. Authentication, tool access and private routing remain unqualified."
            }
        ]
    }
};
