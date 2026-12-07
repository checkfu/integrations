export default {
    "format": 1,
    "id": "microsoft-planner",
    "name": "Microsoft Planner",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "settings": [
            {
                "id": "plan_id",
                "label": "Planner plan ID",
                "placeholder": "AbCdEfGhIjKlMnOpQrStUvWx0123",
                "pattern": "^[A-Za-z0-9._~-]{28}$",
                "help": "Copy the 28-character, case-sensitive ID returned by Microsoft Graph for the plan. Enter the ID alone."
            }
        ],
        "credentials": {
            "entra_app": {
                "type": "oauth",
                "label": "Sign in with your Microsoft Entra app",
                "authorization_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "https://graph.microsoft.com/Tasks.Read"
                ],
                "permissions": "Delegated Tasks.Read for a work or school account with access to the selected Planner plan. The scope can read tasks and task lists available to that user, including shared tasks. Personal Microsoft accounts are unsupported for this route.",
                "client": {
                    "setup": [
                        "Register a web app for organizational accounts in Microsoft Entra and add the delegated Microsoft Graph Tasks.Read permission. Obtain consent in the organization that has the plan.",
                        "Register the exact Web redirect URI: {redirect_url}",
                        "Use the plan tenant's authority in the host for single-tenant apps or guest sign-in to that tenant."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.microsoft.com/v1.0",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "entra_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /planner/plans/{plan_id}",
                    "response_fields": [
                        "id",
                        "title"
                    ]
                },
                "actions": [
                    {
                        "name": "get_planner_plan",
                        "request": "GET /planner/plans/{plan_id}",
                        "summary": "Read one configured plan's ID, title, creation time, creator and container metadata. Individual tasks and plan details use separate routes.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/auth-v2-user",
                    "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
                    "https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration"
                ],
                "quote": "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token"
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/permissions-reference#tasksread",
                    "https://learn.microsoft.com/en-us/graph/api/plannerplan-get?view=graph-rest-1.0"
                ],
                "quote": "Allows the app to read the signed-in user's tasks and task lists, including any shared with the user."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/plannerplan-get?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/resources/plannerplan?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/resources/planner-identifiers-disclaimer?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/resources/planner-overview?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/planner/planner-for-admins"
                ],
                "quote": "Bearer {token}. Required."
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/microsoftgraph/msgraph-metadata/master/apis.yaml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description",
                    "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/quickstart/foundry",
                    "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference",
                    "https://workiq.svc.cloud.microsoft/.well-known/oauth-protected-resource/mcp"
                ],
                "quote": "api://workiq.svc.cloud.microsoft/WorkIQAgent.Ask offline_access"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/change-notifications-overview",
                    "https://learn.microsoft.com/en-us/connectors/planner/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.microsoft_planner_owner_plan_receipt",
                "detail": "The commercial Graph request for Microsoft's documented example returned HTTP 401 with InvalidAuthenticationToken. The receipt describes a plan and cannot identify the signed-in account. A live delegated success requires access to an eligible plan in the owner's tenant. The Graph reference supports basic plans, now called unified plans in current Planner guidance, and excludes legacy premium plans. The separate beta plans_v2 contract remains outside this route. This route is distinct from Microsoft To Do's personal task lists."
            },
            {
                "surface": "api",
                "needs": "api.microsoft_planner_product_action_projection",
                "detail": "The named SDK action requests one owner-configured plan. The guided product OpenAPI action does not project settings-bound paths. Microsoft's full Graph OpenAPI contains other workloads and writes. This definition covers the commercial endpoint and delegated grant. National clouds and application-only Tasks.Read.All use separate qualifications."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.microsoft_planner_catalog_setup",
                "detail": "The guided catalog API connection currently accepts key-based credentials. The SDK request takes a delegated token acquired by the host in the appropriate Entra tenant. Tenant consent and the host's authorize and token exchange remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.microsoft_planner_work_iq_owner_access",
                "detail": "Microsoft documents Planner MCP in Work IQ and requires Microsoft 365 Copilot licensing and administrator consent. Anonymous initialization at https://workiq.svc.cloud.microsoft/mcp returned HTTP 401. Its metadata lists Microsoft Entra and WorkIQAgent.Ask, distinct from the Graph read scope. Work IQ exposes multiple Microsoft 365 workloads and tenant policy can enable mutations. A Planner-only owner grant and authorized tool discovery remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.microsoft_planner_native_delivery",
                "detail": "Microsoft's Planner connector exposes task triggers through Power Automate. Planner is absent from the Graph change-notification resource list. A direct Planner callback, delivery proof, and subscription lifecycle remain unverified."
            }
        ]
    }
};
