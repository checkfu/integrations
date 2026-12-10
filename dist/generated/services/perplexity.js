export default {
    "format": 1,
    "id": "perplexity",
    "name": "Perplexity AI",
    "reference": {
        "domain": "perplexity.ai",
        "categories": [
            "productivity"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Perplexity API key",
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
                "type": "actions",
                "base_url": "https://api.perplexity.ai",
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
                    "request": "GET /orchestrator/v1/models",
                    "response_type": "object",
                    "response_fields": [
                        "data.0.id"
                    ],
                    "expect": {
                        "object": "list",
                        "data.0.object": "model"
                    },
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.perplexity.ai/orchestrator/v1/models"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "object": "list",
                                    "data": [
                                        {
                                            "id": "perplexity/example-model",
                                            "object": "model"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "object": "list",
                                    "data": []
                                },
                                {
                                    "object": "list",
                                    "data": [
                                        {
                                            "id": "perplexity/example-model",
                                            "object": "error"
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "search",
                        "request": "POST /search",
                        "summary": "Search the web. Successful requests incur Perplexity Search API charges.",
                        "input": {
                            "query": {
                                "type": "string",
                                "required": true,
                                "description": "Search query."
                            },
                            "max_results": {
                                "type": "integer",
                                "enum": [
                                    1,
                                    2,
                                    3,
                                    4,
                                    5,
                                    6,
                                    7,
                                    8,
                                    9,
                                    10,
                                    11,
                                    12,
                                    13,
                                    14,
                                    15,
                                    16,
                                    17,
                                    18,
                                    19,
                                    20
                                ],
                                "description": "Maximum number of results. Defaults to ten."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.perplexity.ai/docs/search/quickstart#authentication"
                ],
                "quote": "Authorization: Bearer $PERPLEXITY_API_KEY"
            },
            "api": {
                "read": "2026-12-10",
                "from": [
                    "https://docs.perplexity.ai/docs/search/quickstart",
                    "https://docs.perplexity.ai/api-reference/gateway-models-get",
                    "https://docs.perplexity.ai/docs/orchestrator/faq"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented Orchestrator model metadata read returned HTTP 401 both without credentials and with a placeholder bearer key. A successful live read with an owner-issued project key is pending. The Search API remains an explicit metered action."
            }
        ]
    }
};
