export default {
    "format": 1,
    "id": "stability-ai",
    "name": "Stability AI",
    "reference": {
        "domain": "stability.ai",
        "categories": [
            "design"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Stability AI API key",
                "permissions": "Use a key from the intended Stability account. Other endpoints on the API host can generate media and consume credits.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create or select a key in the Stability platform API keys page."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://prod-nlb.stability.ai/docs",
                "base_url": "https://api.stability.ai/v1",
                "headers": {
                    "Accept": "application/json"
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
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.stability.ai/v1/user/account"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "fixture-user",
                                    "organizations": []
                                },
                                "account": "fixture-user"
                            },
                            "action": "get_current_account"
                        }
                    ],
                    "request": "GET /user/account",
                    "account": "{id}",
                    "response_fields": [
                        "organizations"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_account",
                        "request": "GET /user/account",
                        "summary": "Read the Stability account associated with the key without generating media.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://prod-nlb.stability.ai/docs",
                    "https://platform.stability.ai/docs/api-reference/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.stability_ai_owner_identity",
                "detail": "Confirm that the documented v1 identity route returns the account for a current platform key. Media creation uses separately versioned endpoints."
            }
        ]
    }
};
