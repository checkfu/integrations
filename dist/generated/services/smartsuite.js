export default {
    "format": 1,
    "id": "smartsuite",
    "name": "SmartSuite",
    "reference": {
        "domain": "smartsuite.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "settings": [
            {
                "id": "workspace_id",
                "label": "Workspace ID",
                "placeholder": "sv25cxf2",
                "pattern": "^[A-Za-z0-9]{8}$",
                "help": "Copy the eight characters after app.smartsuite.com in the workspace URL."
            },
            {
                "id": "solution_id",
                "label": "Solution ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Copy the solution ID from the workspace URL."
            }
        ],
        "credentials": {
            "workspace_key": {
                "type": "secret",
                "label": "SmartSuite API key",
                "permissions": "Acts with the permissions of the workspace member who issued the key.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Open the member profile and copy its API token."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to SmartSuite MCP",
                "permissions": "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions.",
                "discover": "https://app.smartsuite.com/v1/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.smartsuite.com/docs/solution-data/solutions/get-solution",
                "base_url": "https://app.smartsuite.com/api/v1",
                "headers": {
                    "Accept": "application/json",
                    "ACCOUNT-ID": "{workspace_id}"
                },
                "accepts": [
                    {
                        "credential": "workspace_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /solutions/{solution_id}/",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_solution",
                        "request": "GET /solutions/{solution_id}/",
                        "summary": "Read details for the selected Solution in the specified workspace."
                    }
                ]
            },
            "mcp": {
                "url": "https://app.smartsuite.com/v1/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "key": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.smartsuite.com/docs/authentication"
                ]
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.smartsuite.com/docs/intro",
                    "https://developers.smartsuite.com/docs/solution-data/solutions/get-solution"
                ],
                "quote": "Retrieves a single Solution."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.smartsuite.com/docs/ai/mcp/other",
                    "https://app.smartsuite.com/.well-known/oauth-protected-resource/v1/mcp",
                    "https://app.smartsuite.com/authentication/oauth/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.smartsuite_owner_solution",
                "detail": "Check the selected Solution with a permitted key and matching workspace header in an owner account."
            },
            {
                "surface": "mcp",
                "needs": "mcp.smartsuite_owner_consent",
                "detail": "Anonymous initialize challenged for OAuth. The first-party issuer advertised dynamic client registration and S256. Verify owner consent, an authorized read and revocation."
            },
            {
                "surface": "events",
                "needs": "events.smartsuite_authenticated_change_feed",
                "detail": "Verify the notification signature, binding to the saved registration and workspace, cursor semantics, expiration, and removal before enabling this feed."
            }
        ]
    }
};
