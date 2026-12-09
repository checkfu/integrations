export default {
    "format": 1,
    "id": "plivo",
    "name": "Plivo",
    "reference": {
        "domain": "plivo.com",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "auth_id",
                "label": "Account Auth ID",
                "placeholder": "fixtureAccount",
                "pattern": "^[A-Za-z0-9]{1,64}$",
                "help": "Use the Auth ID used as the credential username."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.plivo.com/v1",
                "accepts": [
                    {
                        "credential": "account",
                        "send": {
                            "basic": {
                                "username": "{auth_id}",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /Account/{auth_id}/",
                    "account": "{auth_id}",
                    "response_fields": [
                        "auth_id"
                    ],
                    "examples": [
                        {
                            "credential": "account",
                            "setup_credentials": [],
                            "settings": {
                                "auth_id": "fixtureAccount"
                            },
                            "credential_values": {
                                "auth_id": "fixtureAccount",
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.plivo.com/v1/Account/fixtureAccount/"
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZUFjY291bnQ6Zml4dHVyZS1hY2Nlc3MtdG9rZW4="
                            },
                            "response": {
                                "body": {
                                    "auth_id": "fixtureAccount",
                                    "account_type": "standard"
                                },
                                "account": "fixtureAccount"
                            },
                            "action": "read_account"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_account",
                        "request": "GET /Account/{auth_id}/",
                        "summary": "Read details of the configured Plivo account."
                    }
                ]
            }
        },
        "credentials": {
            "account": {
                "type": "secret",
                "label": "Plivo account credentials",
                "permissions": "Use the Auth ID and Auth Token of the configured account.",
                "fields": [
                    {
                        "id": "auth_id",
                        "label": "Auth ID",
                        "secret": false
                    },
                    {
                        "id": "token",
                        "label": "Auth Token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.plivo.com/docs/account/api/account",
                    "https://docs.plivo.com/docs/voice/api/overview"
                ],
                "quote": "Retrieve Account Details"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.multi_field_setup",
                "detail": "Guided credential entry for an Auth ID and Auth Token needs multi-field setup. The documented Basic credential and account read use the shared package builders."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
