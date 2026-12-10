export default {
    "format": 1,
    "id": "azure-devops",
    "name": "Azure DevOps",
    "reference": {
        "domain": "dev.azure.com",
        "categories": [
            "code-hosting",
            "ci-cd"
        ],
        "settings": [
            {
                "id": "organization",
                "label": "Azure DevOps organization",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9-]{0,47}[A-Za-z0-9]$|^[A-Za-z0-9]$",
                "help": "Enter the Azure DevOps Services organization name after dev.azure.com in its URL."
            }
        ],
        "credentials": {
            "personal_access_token": {
                "type": "secret",
                "label": "Organization-scoped Azure DevOps personal access token",
                "permissions": "Use a short-lived organization-scoped token with Project and Team read access (vso.project). Polling work item revisions also needs Work Items read (vso.work). The current user needs access to the project.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In Azure DevOps, open User settings, Personal access tokens. Select the intended organization and grant Project and Team read access. Add Work Items read if you will poll work item revisions."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://dev.azure.com/{organization}",
                "url": "https://learn.microsoft.com/en-us/rest/api/azure/devops/core/projects/list?view=azure-devops-rest-7.1",
                "accepts": [
                    {
                        "credential": "personal_access_token",
                        "send": {
                            "basic": {
                                "username": "",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /_apis/projects?$top=1&api-version=7.1",
                    "response_fields": [
                        "count",
                        "value"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_project",
                        "request": "GET /_apis/projects?$top=1&api-version=7.1",
                        "summary": "Read the first accessible project's metadata in the configured Azure DevOps organization."
                    }
                ]
            },
            "poll": [
                {
                    "id": "work_item_revisions",
                    "summary": "Read new work item revisions in one Azure DevOps project. The request includes the changed time, work item type and state.",
                    "credential": "personal_access_token",
                    "request": "GET /{project}/_apis/wit/reporting/workItemRevisions",
                    "inputs": [
                        {
                            "id": "project",
                            "label": "Project name or ID",
                            "help": "The project name or UUID from Azure DevOps. The personal access token also needs Work Items read.",
                            "pattern": "^[A-Za-z0-9][A-Za-z0-9_. -]{0,63}$"
                        }
                    ],
                    "query": {
                        "api-version": "7.1",
                        "fields": "System.ChangedDate,System.WorkItemType,System.State",
                        "$maxPageSize": 25
                    },
                    "page_size_parameter": "$maxPageSize",
                    "items": "values",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": [
                            "fields",
                            "System.ChangedDate"
                        ]
                    },
                    "cursor": {
                        "kind": "opaque",
                        "initial_parameter": "startDateTime",
                        "initial_unit": "iso",
                        "parameter": "continuationToken",
                        "token_link_field": "nextLink",
                        "end_field": "isLastBatch"
                    },
                    "examples": [
                        {
                            "source": "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions/read-reporting-revisions-get?view=azure-devops-rest-7.1",
                            "inputs": {
                                "project": "Fabrikam-Fiber-Git"
                            },
                            "settings": {
                                "organization": "fabrikam"
                            },
                            "host": "dev.azure.com",
                            "request": {
                                "url": "https://dev.azure.com/fabrikam/Fabrikam-Fiber-Git/_apis/wit/reporting/workItemRevisions?api-version=7.1&fields=System.ChangedDate%2CSystem.WorkItemType%2CSystem.State&%24maxPageSize=25&startDateTime=2015-06-23T18%3A25%3A17.000Z"
                            },
                            "start": "2015-06-23T18:25:17Z",
                            "body": {
                                "values": [
                                    {
                                        "id": 3,
                                        "rev": 8,
                                        "fields": {
                                            "System.ChangedDate": "2015-06-23T18:25:16.137Z"
                                        }
                                    }
                                ],
                                "nextLink": "https://dev.azure.com/fabrikam/Fabrikam-Fiber-Git/_apis/wit/reporting/workItemRevisions?continuationToken=813;350;1&includeIdentityRef=true&api-version=2.0",
                                "isLastBatch": true
                            }
                        }
                    ]
                }
            ]
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate",
                    "https://learn.microsoft.com/en-us/azure/devops/organizations/settings/naming-restrictions"
                ],
                "quote": "Create an organization-scoped PAT with only the required scopes"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/azure/devops/core/projects/list?view=azure-devops-rest-7.1",
                    "https://learn.microsoft.com/en-us/azure/devops/integrate/concepts/rest-api-versioning"
                ],
                "quote": "Get all projects in the organization that the authenticated user has access to."
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/devops/integrate/get-started/authentication/entra-oauth",
                    "https://learn.microsoft.com/en-us/azure/devops/integrate/get-started/authentication/azure-devops-oauth"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops",
                    "https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server-troubleshooting?view=azure-devops",
                    "https://github.com/microsoft/azure-devops-mcp"
                ],
                "quote": "Personal access tokens (PATs) aren't supported for the remote server."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/azure/devops/service-hooks/services/webhooks?view=azure-devops",
                    "https://learn.microsoft.com/en-us/azure/devops/service-hooks/events?view=azure-devops",
                    "https://learn.microsoft.com/en-us/rest/api/azure/devops/hooks/subscriptions/create?view=azure-devops-rest-7.1"
                ],
                "quote": "Service hooks"
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions/read-reporting-revisions-get?view=azure-devops-rest-7.1",
                    "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions?view=azure-devops-rest-7.1"
                ],
                "quote": "Project-scoped requests will only return work item revisions from the specified project."
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.azure_devops_owner_revisions_receipt",
                "detail": "Microsoft's response example is scoped to a project in the fixture. A live project receipt needs a personal access token that can read work items and a subsequent continuation page."
            },
            {
                "surface": "api",
                "needs": "api.azure_devops_owner_pat_and_openapi_selection",
                "detail": "Unauthenticated project list requests against the public dnceng and dotnet organizations redirected to sign-in. The catalog fixes the project limit to one and requires a project-list JSON receipt. Owner credential validation and a separate OpenAPI import remain pending."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.azure_devops_entra_web_client",
                "detail": "Microsoft recommends Microsoft Entra OAuth for new Azure DevOps applications. Consent, the registered redirect, and an authenticated Azure DevOps audience token need owner qualification."
            },
            {
                "surface": "mcp",
                "needs": "mcp.azure_devops_entra_remote_client",
                "detail": "Microsoft documents https://mcp.dev.azure.com/{organization} for an Azure DevOps Services organization backed by Microsoft Entra. Microsoft documents manual app registration for selected clients and says Entra does not support the required dynamic registration for other clients. Remote MCP consent and tool access remain unverified. The separate local server supports a PAT or Microsoft Entra authentication."
            },
            {
                "surface": "events",
                "needs": "events.azure_devops_service_hook_delivery",
                "detail": "Azure DevOps Service Hooks registers per-project subscriptions and delivers JSON to a webhook. Microsoft documents optional Basic authentication over HTTPS. Signed payload identity and a registered and revoked delivery journey remain unverified."
            }
        ]
    }
};
