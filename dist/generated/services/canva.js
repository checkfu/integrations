export default {
    "format": 1,
    "id": "canva",
    "name": "Canva",
    "reference": {
        "domain": "canva.com",
        "categories": [
            "design"
        ],
        "credentials": {
            "connect_app": {
                "type": "oauth",
                "label": "Canva Connect app",
                "permissions": "Authorize the app with profile:read to read the selected user's Canva identity and profile. The user approves the scopes assigned to the app.",
                "authorization_url": "https://www.canva.com/api/oauth/authorize",
                "token_url": "https://api.canva.com/rest/v1/oauth/token",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "profile:read"
                ],
                "client": {
                    "setup": [
                        "In the Canva Developer Portal, create an app with REST APIs enabled and grant Profile read.",
                        "In the app's Outside Canva settings, add {redirect_url} to Redirect URLs and copy the app credentials."
                    ]
                }
            },
            "assistant_app": {
                "type": "oauth_discovered",
                "label": "Canva MCP app",
                "discover": "https://api.canva.com/connect/v1/mcp",
                "registration": "preregistered",
                "permissions": "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.",
                "client": {
                    "setup": [
                        "In the Canva Developer Portal, create an app with Canva MCP enabled.",
                        "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.canva.dev/docs/apps/rest-apis/reference/users/users-profile/",
                "base_url": "https://api.canva.com/rest",
                "accepts": [
                    {
                        "credential": "connect_app"
                    }
                ],
                "check": {
                    "request": "GET /v1/users/me",
                    "account": "{team_user.user_id}",
                    "response_fields": [
                        "team_user.user_id",
                        "team_user.team_id"
                    ]
                },
                "actions": [
                    {
                        "name": "read_current_profile",
                        "request": "GET /v1/users/me/profile",
                        "summary": "Read the display name of the authorized Canva user."
                    }
                ]
            },
            "mcp": {
                "url": "https://api.canva.com/connect/v1/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "assistant_app"
                    }
                ]
            }
        },
        "sources": {
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://www.canva.dev/docs/apps/rest-apis/authentication/",
                    "https://www.canva.dev/docs/apps/rest-apis/reference/authentication/generate-access-token/"
                ],
                "quote": "the OAuth authorization code flow with Proof Key for Code Exchange"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.canva.dev/docs/apps/rest-apis/reference/users/",
                    "https://www.canva.dev/docs/apps/rest-apis/reference/users/users-profile/",
                    "https://www.canva.dev/sources/connect/api/latest/api.yml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.canva.dev/docs/apps/mcp/access/",
                    "https://www.canva.dev/docs/apps/quickstart/",
                    "https://api.canva.com/.well-known/oauth-protected-resource/connect/v1/mcp",
                    "https://www.canva.com/.well-known/oauth-authorization-server"
                ],
                "quote": "The app's credentials give you a client ID and client secret"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.canva_owner_profile_scope_receipt",
                "detail": "The reference includes a broad OpenAPI document with writes. The catalog exposes the two documented profile reads. Owner app setup, user consent and an authenticated read remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.canva_preregistered_owner_app",
                "detail": "Public resource metadata identifies the Canva issuer and S256. It advertises neither dynamic registration nor client metadata documents. A Canva MCP app registration, redirect and authenticated owner tool call remain pending."
            }
        ]
    }
};
