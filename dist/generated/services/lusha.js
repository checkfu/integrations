export default {
    "format": 1,
    "id": "lusha",
    "name": "Lusha",
    "reference": {
        "domain": "lusha.com",
        "categories": [
            "sales"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Lusha API key",
                "permissions": "Use an API key from the Lusha account with access to the v3 usage endpoint.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create an API key in the API settings of the target Lusha account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.lusha.com/account/usage",
                "base_url": "https://api.lusha.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "api_key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v3/account/usage",
                    "response_fields": [
                        "credits.remaining",
                        "rateLimits",
                        "plan.category",
                        "pricing"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.lusha.com/v3/account/usage"
                            },
                            "auth_headers": {
                                "api_key": "fixture"
                            },
                            "action": "get_account_usage",
                            "response": {
                                "body": {
                                    "credits": {
                                        "remaining": 0
                                    },
                                    "rateLimits": {
                                        "daily": null
                                    },
                                    "plan": {
                                        "category": "professional"
                                    },
                                    "pricing": {}
                                },
                                "account": null
                            }
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_account_usage",
                        "request": "GET /v3/account/usage",
                        "summary": "Read the authorized account's credits, rate limits, plan and API credit costs."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.lusha.com/account/usage",
                    "https://docs.lusha.com/api-reference/account/get-account-usage"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.lusha.com/account/usage",
                    "https://www.lusha.com/releases/lusha-api-v3/",
                    "https://docs.lusha.com/authentication"
                ],
                "quote": "api_key: YOUR_API_KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.lusha_owner_usage",
                "detail": "Verify the v3 usage response with an owner-issued key. The documented usage read allows five requests per minute."
            }
        ]
    }
};
