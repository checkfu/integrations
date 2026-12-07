export default {
    "format": 1,
    "id": "microsoft-entra-id",
    "name": "Microsoft Entra ID",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "authentication"
        ],
        "credentials": {
            "graph_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Microsoft work or school account",
                "authorization_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "https://graph.microsoft.com/User.Read",
                    "offline_access"
                ],
                "permissions": "Read the signed-in user's profile and their directory relationships.",
                "client": {
                    "setup": [
                        "Register a web application in Microsoft Entra. Set Supported account types to Accounts in any Microsoft Entra directory.",
                        "Add the Microsoft Graph delegated User.Read permission.",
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
                    "request": "GET /v1.0/me?$select=id,displayName",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "read_signed_in_profile",
                        "request": "GET /v1.0/me?$select=id,displayName",
                        "summary": "Read the name and directory ID of the signed-in user."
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
                    "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"
                ],
                "quote": "Bearer {token}. Required."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/mcp-server/get-started"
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
                "needs": "mcp.it_admin_consent",
                "detail": "Microsoft MCP Server for IT Admins has its own audience and requires separately consented delegated permissions."
            },
            {
                "surface": "events",
                "needs": "events.graph_subscription",
                "detail": "Directory user change notifications need User.Read.All and subscription lifecycle handling."
            }
        ]
    }
};
