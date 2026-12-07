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
                "read": "2026-12-07",
                "from": [
                    "https://docs.perplexity.ai/docs/search/quickstart"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.non_billable_credential_check",
                "detail": "The Search API charges per successful query. Search is an explicit action and is never used as an automatic key check."
            }
        ]
    }
};
