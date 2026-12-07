export default {
    "format": 1,
    "id": "linkup",
    "name": "Linkup",
    "reference": {
        "domain": "linkup.so",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Linkup API key",
                "permissions": "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Linkup API key",
                        "secret": true,
                        "help": "Create a key in your Linkup account dashboard and send it in the HTTP Authorization header."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.linkup.so",
                "url": "https://docs.linkup.so/pages/documentation/endpoints/account/balance.md",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/credits/balance",
                    "response_fields": [
                        "balance"
                    ]
                },
                "actions": [
                    {
                        "name": "get_credit_balance",
                        "request": "GET /v1/credits/balance",
                        "summary": "Read the Linkup account's current credit balance.",
                        "response_media_type": "application/json"
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.linkup.so/mcp",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "availability": {
                "read": "2026-12-07",
                "from": [
                    "https://www.linkup.so/",
                    "https://status.linkup.so/",
                    "https://www.linkup.so/pricing"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.linkup.so/pages/documentation/platform/authentication.md"
                ],
                "quote": "Bearer token in the `Authorization` header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.linkup.so/pages/documentation/endpoints/account/balance.md",
                    "https://api.linkup.so/v1/openapi.json"
                ],
                "quote": "The number of credits remaining in your account."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.linkup.so/pages/integrations/mcp/mcp",
                    "https://github.com/LinkupPlatform/js-mcp-server"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.linkup_owner_balance_receipt",
                "detail": "The bounded balance request returned 401 anonymously. An owner-key receipt remains unverified. Broad document import, usage-backed requests and the separate x402 payment flow require qualification."
            },
            {
                "surface": "mcp",
                "needs": "mcp.linkup_authorized_tool_list",
                "detail": "The anonymous Streamable HTTP response returned 200 with an initialization error reporting upstream 401. The preset uses the documented bearer header. Authorized tool listing and execution require an owner key."
            }
        ]
    }
};
