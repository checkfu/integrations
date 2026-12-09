export default {
    "format": 1,
    "id": "lemlist",
    "name": "Lemlist",
    "reference": {
        "domain": "lemlist.com",
        "categories": [
            "email",
            "sales"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Lemlist API key",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "API key",
                        "secret": true
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Lemlist MCP",
                "discover": "https://app.lemlist.com/mcp",
                "registration": "dynamic",
                "client": {
                    "setup": [
                        "Use a client name other than the reserved Lemlist name."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://developer.lemlist.com/api-reference/openapi/v2.json",
                "document_operations": [
                    "listViews"
                ],
                "base_url": "https://api.lemlist.com/api",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "",
                                "password": "{api_key}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /team/credits"
                },
                "actions": [
                    {
                        "name": "list_campaigns",
                        "request": "GET /campaigns?version=v2&limit=10",
                        "summary": "List up to ten campaigns."
                    }
                ]
            },
            "mcp": {
                "url": "https://app.lemlist.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-API-Key",
                            "value": "{api_key}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.lemlist.com/api-reference/getting-started/authentication"
                ],
                "quote": "The login (username) is always empty."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.lemlist.com/api-reference/endpoints/team/get-team-credits",
                    "https://developer.lemlist.com/api-reference/endpoints/campaigns/get-many-campaigns",
                    "https://developer.lemlist.com/api-reference/openapi/v2.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.lemlist.com/mcp/setup"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.lemlist.com/api-reference/endpoints/webhooks/add-webhook"
                ],
                "quote": "Sent back to your endpoint as a secret field in the JSON body of every webhook call"
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.shared_token",
                "detail": "The registration secret is echoed in the request body. It establishes shared-token proof, and rotation requires recreating the registration."
            }
        ]
    }
};
