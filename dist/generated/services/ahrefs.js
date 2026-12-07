export default {
    "format": 1,
    "id": "ahrefs",
    "name": "Ahrefs",
    "reference": {
        "domain": "ahrefs.com",
        "categories": [
            "analytics",
            "marketing"
        ],
        "credentials": {
            "workspace_key": {
                "type": "secret",
                "label": "Ahrefs workspace API v3 key",
                "permissions": "Use a workspace key for your own organization's integration. The subscription limits read is free. Other API operations can consume workspace units or change workspace resources. Workspace owners and admins manage keys, expiration, and applicable per-key consumption limits.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API v3 key",
                        "secret": true,
                        "help": "In Ahrefs Account settings, open API keys and create a workspace API v3 key with an expiration and usage limit."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.ahrefs.com/en/api/reference/subscription-info/get-limits-and-usage",
                "base_url": "https://api.ahrefs.com/v3",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "workspace_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /subscription-info/limits-and-usage?output=json",
                    "response_fields": [
                        "limits_and_usage.subscription"
                    ]
                },
                "actions": [
                    {
                        "name": "get_limits_and_usage",
                        "request": "GET /subscription-info/limits-and-usage",
                        "response_media_type": "application/json",
                        "summary": "Read the workspace subscription tier, API unit allowances and usage, and the current key's expiration and usage limits. This endpoint consumes no API units."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ahrefs.com/en/api/docs/api-keys-creation-and-management"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ahrefs.com/en/api/reference/subscription-info/get-limits-and-usage",
                    "https://docs.ahrefs.com/en/api/docs/introduction",
                    "https://docs.ahrefs.com/en/api/docs/limits-consumption"
                ],
                "quote": "Requests to this endpoint are free and do not consume any API units."
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ahrefs.com/openapi.json"
                ]
            },
            "external_apps": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ahrefs.com/en/ahrefs-connect/docs/how-it-works",
                    "https://docs.ahrefs.com/en/ahrefs-connect/docs/approval-process"
                ],
                "quote": "Your app integrates with Ahrefs API via OAuth."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ahrefs.com/en/mcp/docs/introduction",
                    "https://docs.ahrefs.com/en/mcp/docs/chatgpt-web"
                ],
                "quote": "Using the external MCP endpoint via custom scripts, bridges, or standalone HTTP/JSON-RPC clients is unsupported and not permitted."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ahrefs_workspace_key_and_curated_import",
                "detail": "The limits read returned HTTP 403 without a key. An owner-issued workspace key remains unverified. The receipt identifies the subscription tier and limits. It supplies no stable key-owner or workspace ID. Ahrefs publishes a full OpenAPI 3.2 document with metered data calls and workspace writes. The catalog exposes only the free metadata action."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.ahrefs_connect_partner_approval",
                "detail": "Ahrefs Connect is the separate reviewed OAuth program for external customer integrations. Production activation for new partners requires Enterprise and vendor approval. The workspace key describes the owner-operated use case."
            },
            {
                "surface": "mcp",
                "needs": "mcp.ahrefs_approved_client",
                "detail": "Ahrefs documents https://api.ahrefs.com/mcp/mcp for supported clients on paid plans from Lite. Its external MCP terms prohibit custom scripts, bridges, and standalone HTTP or JSON-RPC clients. The catalog keeps the server as source evidence. Approved-client authorization and metered tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.ahrefs_authenticated_callback",
                "detail": "The API v3 reference covers reporting and management. A vendor-signed callback, delivery example, and registration lifecycle remain unverified."
            }
        ]
    }
};
