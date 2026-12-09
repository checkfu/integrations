export default {
    "format": 1,
    "id": "otter",
    "name": "Otter",
    "reference": {
        "domain": "otter.ai",
        "categories": [
            "productivity"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.otter.ai/v1",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /workspace",
                    "account": "{data.id}",
                    "response_fields": [
                        "data.id"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.otter.ai/v1/workspace"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "id": 42,
                                        "name": "Example workspace"
                                    }
                                },
                                "account": "42"
                            },
                            "action": "get_workspace"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_workspace",
                        "request": "GET /workspace",
                        "summary": "Read the workspace associated with the access token."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use an Otter public API token issued by a workspace administrator.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://help.otter.ai/hc/en-us/articles/36130822688279-Otter-ai-Public-API"
                ],
                "quote": "GET /workspace"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://help.otter.ai/hc/en-us/articles/35287607569687-Otter-MCP-Server"
                ],
                "quote": "Otter MCP Server"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.connection_receipt",
                "detail": "Otter documents a remote MCP server. OAuth setup and connection evidence are pending."
            }
        ]
    }
};
