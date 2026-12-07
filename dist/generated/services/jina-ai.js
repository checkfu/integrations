export default {
    "format": 1,
    "id": "jina-ai",
    "name": "Jina AI",
    "reference": {
        "domain": "jina.ai",
        "categories": [
            "infrastructure",
            "documentation"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Jina AI API key",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://api.jina.ai/openapi.json",
                "base_url": "https://api.jina.ai",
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
                    "request": "GET /v1/batches?limit=1",
                    "response_fields": [
                        "length"
                    ]
                },
                "actions": [
                    {
                        "name": "list_models",
                        "request": "GET /v1/models",
                        "summary": "Read the available models, supported inputs, and pricing without running inference."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.jina.ai/v1",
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
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://api.jina.ai/openapi.json"
                ],
                "quote": "Authorization: Bearer jina_YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://api.jina.ai/docs",
                    "https://api.jina.ai/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://github.com/jina-ai/MCP#usage"
                ],
                "quote": "https://mcp.jina.ai/v1"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.batch_key_tier_validation",
                "detail": "Listing batch jobs requires an API key. Validate live keys against the supported batch-access tiers."
            },
            {
                "surface": "mcp",
                "needs": "mcp.tool_access_qualification",
                "detail": "Anonymous initialization works. Access and rate limits vary by tool and key."
            }
        ]
    }
};
