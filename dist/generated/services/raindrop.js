export default {
    "format": 1,
    "id": "raindrop",
    "name": "Raindrop.io",
    "reference": {
        "domain": "raindrop.io",
        "categories": [
            "productivity"
        ],
        "credentials": {
            "test_token": {
                "type": "secret",
                "label": "Raindrop.io test token",
                "permissions": "Grants API access to your Raindrop.io account, including reading and changing bookmarks, collections, tags, and highlights.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Test token",
                        "secret": true,
                        "help": "Open your app in Raindrop.io Settings under Integrations and copy its Test token for your own account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.raindrop.io",
                "accepts": [
                    {
                        "credential": "test_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /rest/v1/user",
                    "expect": {
                        "result": true
                    },
                    "account": "{user._id}"
                },
                "actions": [
                    {
                        "name": "list_recent_bookmarks",
                        "request": "GET /rest/v1/raindrops/0?page=0&perpage=5&sort=-created",
                        "summary": "List the five newest bookmarks across the connected library, excluding Trash."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.raindrop.io/v1/authentication",
                    "https://developer.raindrop.io/v1/authentication/token",
                    "https://developer.raindrop.io/v1/authentication/calls"
                ],
                "quote": "Bearer access_token"
            },
            "rest_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.raindrop.io/v1/authentication/token"
                ],
                "quote": "https://raindrop.io/oauth/access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.raindrop.io/v1/user/authenticated",
                    "https://developer.raindrop.io/v1/raindrops/multiple",
                    "https://developer.raindrop.io/llms.txt"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.raindrop.io/mcp/mcp",
                    "https://help.raindrop.io/integrations/mcp",
                    "https://blog.raindrop.io/connect-agent/"
                ],
                "quote": "Authorization: Bearer <your-token>"
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://api.raindrop.io/.well-known/oauth-protected-resource",
                    "https://api.raindrop.io/.well-known/oauth-protected-resource/rest/v2/ai/mcp",
                    "https://api.raindrop.io/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api.raindrop.io/v2/oauth/access_token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vendor_openapi",
                "detail": "Raindrop.io publishes REST endpoint documentation. A first-party machine-readable OpenAPI document remains unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.json_token_exchange",
                "detail": "App OAuth for other accounts uses a JSON token exchange and refresh. This definition uses the documented token for the owner's account."
            },
            {
                "surface": "events",
                "needs": "events.vendor_delivery_proof",
                "detail": "A first-party outbound webhook protocol and signed delivery example remain unverified in the bookmark API documentation."
            },
            {
                "surface": "mcp",
                "needs": "mcp.resource_metadata_scope",
                "detail": "The official endpoint is https://api.raindrop.io/rest/v2/ai/mcp. Its anonymous challenge points to metadata identifying /rest/v2. Separate path-scoped metadata matches the exact endpoint and its issuer advertises dynamic client registration and S256. The documented REST bearer option still needs a qualified catalog setup."
            },
            {
                "surface": "mcp",
                "needs": "mcp.account_plan_qualification",
                "detail": "The developer guide describes the beta as Pro-only. The current help and product announcement describe Free filtering and Pro text and semantic search. Live plan behavior remains unverified."
            }
        ]
    }
};
