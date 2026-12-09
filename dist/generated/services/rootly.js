export default {
    "format": 1,
    "id": "rootly",
    "name": "Rootly",
    "reference": {
        "domain": "rootly.com",
        "categories": [
            "incident-management"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Rootly API key",
                "permissions": "Select a key with access to the intended team's services. The API permissions come from the key's organization roles or the teams assigned to it.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Issue a suitable token in Organization Settings, then API Keys. New keys require an expiration date."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.rootly.com/api-reference/services/list-services",
                "base_url": "https://api.rootly.com/v1",
                "headers": {
                    "Accept": "application/vnd.api+json"
                },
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
                    "request": "GET /services?page%5Bsize%5D=1",
                    "response_fields": [
                        "data",
                        "links",
                        "meta"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.rootly.com/v1/services?page%5Bsize%5D=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "data": [],
                                    "links": {},
                                    "meta": {
                                        "current_page": 1,
                                        "total_count": 0
                                    }
                                },
                                "account": null
                            }
                        }
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.rootly.com/api-reference/services/list-services"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.rootly.com/api-reference/services/list-services",
                    "https://docs.rootly.com/api-reference/overview.md"
                ],
                "quote": "Bearer authentication header of the form"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.rootly_owner_service_page",
                "detail": "Verify one service page with an owner-issued key confined to the intended teams or roles. The service response contains internal routing and contact metadata. The check retains only pass or fail."
            }
        ]
    }
};
