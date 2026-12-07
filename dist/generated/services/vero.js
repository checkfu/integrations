export default {
    "format": 1,
    "id": "vero",
    "name": "Vero",
    "reference": {
        "domain": "getvero.com",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "campaigns_api_key": {
                "type": "secret",
                "label": "Vero Campaigns API key",
                "permissions": "Request Campaigns API access for the account, then use a Campaigns API secret key for the intended project. The catalog reads broadcast metadata.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Campaigns API key",
                        "secret": true,
                        "help": "In Vero 2.0, open Settings > Project > API Keys > Campaign API. In Vero 1.0, open Project Settings > Campaigns API Keys."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Vero MCP",
                "discover": "https://mcp.getvero.com/mcp",
                "registration": "client_id_document",
                "permissions": "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.getvero.com/api/v2",
                "accepts": [
                    {
                        "credential": "campaigns_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /broadcasts?limit=1",
                    "expect": {
                        "has_more": [
                            true,
                            false
                        ]
                    },
                    "response_fields": [
                        "data"
                    ]
                },
                "actions": [
                    {
                        "name": "get_broadcast",
                        "request": "GET /broadcasts/{id}",
                        "response_media_type": "application/json",
                        "input": {
                            "id": {
                                "type": "integer",
                                "required": true,
                                "description": "The numeric ID of the broadcast."
                            }
                        },
                        "summary": "Read one Vero broadcast's metadata by ID."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.getvero.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getvero.com/api-reference/overview",
                    "https://feedback.getvero.com/changelog/latest-updates-12"
                ],
                "quote": "Authorization: Bearer <api-key>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getvero.com/api-reference/broadcasts/list-broadcasts.md",
                    "https://help.getvero.com/api-reference/broadcasts/get-a-broadcast.md",
                    "https://help.getvero.com/api-reference/campaigns-v2/campaigns-v2.yaml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getvero.com/vero-ai/mcp-authentication.md",
                    "https://help.getvero.com/vero-ai/setup/chatgpt.md",
                    "https://mcp.getvero.com/.well-known/oauth-protected-resource",
                    "https://auth.getvero.com/.well-known/oauth-authorization-server",
                    "https://www.getvero.com/agents/chatgpt"
                ],
                "quote": "OAuth only works at https://mcp.getvero.com/mcp"
            },
            "mcp_access": {
                "read": "2026-12-07",
                "from": [
                    "https://feedback.getvero.com/changelog/latest-update-5",
                    "https://feedback.getvero.com/changelog"
                ],
                "quote": "the Campaigns API and MCP server are enabled on a per-account basis."
            },
            "webhooks": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getvero.com/developer-docs/webhooks.md",
                    "https://help.getvero.com/vero-2/integrations/setting-up-reporting-webhooks.md"
                ],
                "quote": "Vero does not currently retry failed webhook requests."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vero_track_credentials",
                "detail": "Vero 1.0 calls the Track API credential an Auth Token. Vero 2.0 calls it a Tracking API Key. The Track API takes auth_token or tracking_api_key as a request parameter. This definition uses a separate project Campaigns API key in the Authorization header."
            },
            {
                "surface": "api",
                "needs": "api.vero_campaigns_openapi",
                "detail": "The vendor Campaigns OpenAPI document is YAML and includes writes. The catalog's generated tool projects only the named single-broadcast JSON read."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vero_entitled_account",
                "detail": "The hosted OAuth endpoint advertises client ID metadata documents and dynamic registration. Account enablement, browser consent and an authenticated project tool call need a preview-enabled account. Vero labels the API key method at api.getvero.com/mcp as legacy."
            },
            {
                "surface": "events",
                "needs": "events.vero_reporting_delivery_proof",
                "detail": "Vero 2.0 Reporting Webhooks has dashboard controls to add, edit, test, enable and disable event destinations. The guide publishes JSON samples and describes timeout and retry behavior. It gives no delivery proof or programmatic registration operation that can be qualified here."
            }
        ]
    }
};
