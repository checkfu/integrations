export default {
    "format": 1,
    "id": "microsoft-sharepoint",
    "name": "Microsoft SharePoint",
    "reference": {
        "domain": "sharepoint.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "settings": [
            {
                "id": "site_id",
                "label": "SharePoint site ID",
                "help": "Copy the site ID from Microsoft Graph, including the hostname and both GUIDs."
            }
        ],
        "credentials": {
            "graph_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Microsoft work or school account",
                "authorization_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "https://graph.microsoft.com/Sites.Read.All",
                    "offline_access"
                ],
                "permissions": "Read site items that the signed-in person can access.",
                "client": {
                    "setup": [
                        "Register a web application in Microsoft Entra. Set Supported account types to Accounts in any Microsoft Entra directory.",
                        "Add the delegated Microsoft Graph Sites.Read.All permission to your Microsoft Entra web application.",
                        "Register this Web redirect URI: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.microsoft.com",
                "accepts": [
                    {
                        "credential": "graph_sign_in",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1.0/sites/{site_id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_site",
                        "request": "GET /v1.0/sites/{site_id}",
                        "summary": "Read metadata for the configured SharePoint site."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
                    "https://learn.microsoft.com/en-us/entra/identity-platform/howto-convert-app-to-be-multi-tenant",
                    "https://learn.microsoft.com/en-us/graph/api/site-get?view=graph-rest-1.0"
                ],
                "quote": "Bearer {token}. Required."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/site-get?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/sharepoint/dev/apis/sharepoint-rest-graph"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0#permissions"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.work_iq_entitlement",
                "detail": "Microsoft Work IQ MCP requires a separate service audience, supported license, and tenant consent."
            },
            {
                "surface": "events",
                "needs": "events.graph_subscription",
                "detail": "Microsoft Graph supports SharePoint list subscriptions with Sites.Read.All. The receiver must validate the callback and renew subscriptions."
            }
        ]
    }
};
