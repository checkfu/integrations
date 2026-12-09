export default {
    "format": 1,
    "id": "short-io",
    "name": "Short.io",
    "reference": {
        "domain": "short.io",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Short.io API credentials",
                "permissions": "Use a secret API key for an account with a configured domain.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a secret key under Settings, API keys."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.short.io",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/domains?limit=1",
                    "response_type": "array",
                    "response_fields": [
                        "0.id",
                        "0.hostname"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.short.io/api/domains?limit=1",
                                "headers": {
                                    "Accept": "application/json"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "fixture"
                            },
                            "action": "list_first_domain",
                            "response": {
                                "body": [
                                    {
                                        "id": 12345,
                                        "hostname": "links.example.com"
                                    }
                                ],
                                "account": null
                            },
                            "refused_responses": [
                                [],
                                {
                                    "0": {
                                        "id": 12345,
                                        "hostname": "links.example.com"
                                    }
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_domain",
                        "request": "GET /api/domains?limit=1",
                        "response_media_type": "application/json",
                        "summary": "Read at most one domain visible to the account."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.short.io/reference/get_api-domains",
                    "https://developers.short.io/docs/getting-a-list-of-domains"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_credential_receipt",
                "detail": "Verify a bounded page with an owner key and at least one configured domain. An empty array provides no domain receipt."
            }
        ]
    }
};
