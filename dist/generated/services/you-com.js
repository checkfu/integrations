export default {
    "format": 1,
    "id": "you-com",
    "name": "You.com",
    "reference": {
        "domain": "you.com",
        "categories": [
            "infrastructure"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://ydc-index.io",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-API-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /v1/search",
                    "body": {
                        "query": "what is distributed tracing",
                        "count": 1
                    },
                    "response_fields": [
                        "results",
                        "metadata.search_uuid"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://ydc-index.io/v1/search",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "query": "what is distributed tracing",
                                    "count": 1
                                }
                            },
                            "auth_headers": {
                                "X-API-Key": "fixture-token"
                            },
                            "response": {
                                "body": {
                                    "results": {
                                        "web": []
                                    },
                                    "metadata": {
                                        "search_uuid": "d23fdd11-9edd-4ce4-86b6-0bb3ac941814"
                                    }
                                },
                                "account": null
                            }
                        }
                    ]
                }
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Use an API key from the You.com developer dashboard. A live credential check makes one billable search.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://you.com/docs/api-reference/search/v1-search"
                ],
                "quote": "A unique API Key is required to authorize API access."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The shared fixture passes. A live receipt requires an owner-issued key and permission to consume one search credit."
            }
        ]
    }
};
