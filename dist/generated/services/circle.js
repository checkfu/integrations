export default {
    "format": 1,
    "id": "circle",
    "name": "Circle",
    "reference": {
        "domain": "circle.so",
        "categories": [
            "social"
        ],
        "credentials": {
            "admin_v2_token": {
                "type": "secret",
                "label": "Circle Admin API v2 token",
                "permissions": "Use a dedicated Admin v2 token for the intended community. Current Business and higher plans include Admin API access. The token works while its creator remains an administrator and can authorize other administrative reads and writes in that community. API requests count toward plan limits and can incur overage charges.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Admin v2 token",
                        "secret": true,
                        "help": "In the community's Settings, open Developers, then Tokens. Create an Admin v2 token and paste it without the Bearer prefix."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://api.circle.so/apis/admin-api/quick-start",
                "base_url": "https://app.circle.so/api/admin/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "admin_v2_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /community",
                    "account": "{id}",
                    "response_fields": [
                        "id",
                        "name",
                        "slug"
                    ]
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://api.circle.so/apis/admin-api",
                    "https://api.circle.so/apis/admin-api/quick-start",
                    "https://help.circle.so/p/sso-and-integrations/api/create-an-api-token-in-your-community"
                ],
                "quote": "Authorization: Bearer <API_Token>"
            },
            "community": {
                "read": "2026-12-07",
                "from": [
                    "https://api-headless.circle.so/api/admin/v2/swagger.yaml"
                ],
                "quote": "Gets the community the API token belongs to"
            },
            "limits": {
                "read": "2026-12-07",
                "from": [
                    "https://circle.so/pricing",
                    "https://help.circle.so/p/sso-and-integrations/api/understanding-and-managing-your-api-billing"
                ],
                "quote": "overage charges will automatically apply for the excess usage"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.circle.so/p/workflows/workflow-setup/configure-automation-workflows-to-send-webhooks"
                ],
                "quote": "The Webhook action is only available to communities on the Scale and Circle Plus plans."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://circle.so/mcp",
                    "https://app.circle.so/.well-known/oauth-protected-resource/api/mcp",
                    "https://app.circle.so/.well-known/oauth-authorization-server",
                    "https://api.circle.so/llms.txt"
                ],
                "quote": "Only admins can connect and authorize it."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.circle_owner_admin_v2_receipt",
                "detail": "GET /api/admin/v2/community returned HTTP 401 with API token not found anonymously. The production quick-start sends Bearer, while the published Swagger describes Token authentication and gives the production hostname a local-development label. An owner-authorized Bearer receipt remains unverified. The fixed check returns only the documented community ID and has no tenant input. Circle's response can also include signup and privacy settings, internal space IDs, custom copy and URLs, and the reply-to email. The full response and broader Swagger operations stay outside the callable catalog."
            },
            {
                "surface": "events",
                "needs": "events.circle_workflow_delivery_verification",
                "detail": "An owner can configure Send to webhook as a Circle workflow action on an eligible plan. A vendor-signed delivery, a verification contract, and receiver-managed subscription and removal remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.circle_admin_consent_and_tool_scope",
                "detail": "The official product endpoint https://app.circle.so/api/mcp returned 401 anonymously. Resource metadata binds it to Circle's issuer, which advertises read and write scopes, dynamic registration, and S256. Business and higher plans can connect, and a community administrator authorizes full admin-level access. Client registration, owner consent and permission-bounded tool access remain unverified. The separate developer documentation MCP lists search, page retrieval and feedback submission."
            }
        ]
    }
};
