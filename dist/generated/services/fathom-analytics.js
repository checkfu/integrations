export default {
    "format": 1,
    "id": "fathom-analytics",
    "name": "Fathom Analytics",
    "reference": {
        "domain": "usefathom.com",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Fathom Analytics API credentials",
                "permissions": "The selected token determines which API resources can be accessed.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a scoped token in Settings, API."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.usefathom.com/v1",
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
                    "request": "GET /account",
                    "response_fields": [
                        "id"
                    ],
                    "expect": {
                        "object": "account"
                    },
                    "account": "{id}",
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.usefathom.com/v1/account",
                                "headers": {
                                    "Accept": "application/json"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "get_account",
                            "response": {
                                "body": {
                                    "id": 500302232,
                                    "object": "account",
                                    "name": "Fixture"
                                },
                                "account": "500302232"
                            },
                            "refused_responses": [
                                {
                                    "id": 500302232,
                                    "object": "site"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_account",
                        "request": "GET /account",
                        "response_media_type": "application/json",
                        "summary": "Read the account behind the token."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://usefathom.com/api/v1/account",
                    "https://usefathom.com/api/v1/authentication"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_credential_receipt",
                "detail": "Verify the documented read with an account-owned token."
            }
        ]
    }
};
