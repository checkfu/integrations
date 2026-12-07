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
                "permissions": "Use a short-lived organization-scoped token with Project and Team read access (vso.project). The current user still needs permission to see the projects.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In Azure DevOps, open User settings, Personal access tokens. Select the intended organization and grant Project and Team read access."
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
            }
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
            }
        },
        "gaps": [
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
