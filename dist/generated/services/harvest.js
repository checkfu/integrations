export default {
    "format": 1,
    "id": "harvest",
    "name": "Harvest",
    "reference": {
        "domain": "getharvest.com",
        "categories": [
            "project-management",
            "productivity"
        ],
        "settings": [
            {
                "id": "account_id",
                "label": "Harvest account ID",
                "pattern": "^[0-9]+$",
                "placeholder": "12345"
            },
            {
                "id": "user_agent",
                "label": "Application contact",
                "help": "Enter an application name and a support email or website for the required User-Agent header."
            }
        ],
        "credentials": {
            "harvest_oauth": {
                "type": "oauth",
                "label": "Sign in with Harvest",
                "authorization_url": "https://id.getharvest.com/oauth2/authorize",
                "token_url": "https://id.getharvest.com/api/v2/oauth2/token",
                "client_auth": "client_secret_post",
                "permissions": "Access one account under the role held by the signed-in person.",
                "client": {
                    "setup": [
                        "Register a Harvest-only OAuth app with Multi Account disabled.",
                        "Register this redirect URI: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.harvestapp.com/v2",
                "accepts": [
                    {
                        "credential": "harvest_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json",
                    "Harvest-Account-Id": "{account_id}",
                    "User-Agent": "{user_agent}"
                },
                "check": {
                    "request": "GET /users/me",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "list_active_project_assignments",
                        "request": "GET /users/me/project_assignments?per_page=20",
                        "summary": "List up to twenty active project assignments for the signed-in user."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getharvest.com/api-v2/authentication-api/authentication/authentication/"
                ],
                "quote": "https://id.getharvest.com/api/v2/oauth2/token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getharvest.com/api-v2/introduction/overview/general/",
                    "https://help.getharvest.com/api-v2/users-api/users/users/#retrieve-the-currently-authenticated-user",
                    "https://help.getharvest.com/api-v2/users-api/users/project-assignments/#list-active-project-assignments-for-the-currently-authenticated-user"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://support.getharvest.com/api/v2/help_center/en-us/articles/46293697226381.json"
                ]
            }
        },
        "gaps": [
            {
                "surface": "sign-in",
                "needs": "oauth.application_user_agent",
                "detail": "Token exchange examples send the application User-Agent as well as API requests."
            },
            {
                "surface": "mcp",
                "needs": "mcp.client_registration",
                "detail": "Harvest documents an OAuth-protected MCP endpoint. Client registration remains to be verified."
            }
        ]
    }
};
