export default {
    "format": 1,
    "id": "vonage",
    "name": "Vonage",
    "reference": {
        "domain": "vonage.com",
        "categories": [
            "communications"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://rest.nexmo.com",
                "accepts": [
                    {
                        "credential": "account",
                        "send": {
                            "basic": {
                                "username": "{api_key}",
                                "password": "{api_secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /account/get-balance",
                    "response_fields": [
                        "value",
                        "autoReload"
                    ],
                    "examples": [
                        {
                            "credential": "account",
                            "setup_credentials": [],
                            "credential_values": {
                                "api_key": "fixture-key",
                                "api_secret": "fixture-secret"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://rest.nexmo.com/account/get-balance"
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZS1rZXk6Zml4dHVyZS1zZWNyZXQ="
                            },
                            "response": {
                                "body": {
                                    "value": 12.34,
                                    "autoReload": false
                                },
                                "account": null
                            },
                            "action": "get_balance"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_balance",
                        "request": "GET /account/get-balance",
                        "summary": "Read the account balance and auto-reload setting."
                    }
                ]
            }
        },
        "credentials": {
            "account": {
                "type": "secret",
                "label": "Vonage account credentials",
                "permissions": "Use the account API key and API secret from the Vonage dashboard.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "API key",
                        "secret": false
                    },
                    {
                        "id": "api_secret",
                        "label": "API secret",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.vonage.com/en/api/account?source=account",
                    "https://developer.vonage.com/en/account/code-snippets/account-balance"
                ],
                "quote": "Retrieve the current balance of your Vonage API account"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.multi_field_setup",
                "detail": "The shared package builds the credential headers. Guided setup for the ID and secret pair is pending."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential."
            }
        ]
    }
};
