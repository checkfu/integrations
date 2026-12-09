export default {
    "format": 1,
    "id": "viber",
    "name": "Viber",
    "reference": {
        "domain": "viber.com",
        "categories": [
            "messaging"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://chatapi.viber.com/pa",
                "accepts": [
                    {
                        "credential": "bot_token",
                        "send": {
                            "header": "X-Viber-Auth-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "POST /get_account_info",
                    "body": {},
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ],
                    "expect": {
                        "status": 0
                    },
                    "examples": [
                        {
                            "credential": "bot_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://chatapi.viber.com/pa/get_account_info",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {}
                            },
                            "auth_headers": {
                                "X-Viber-Auth-Token": "fixture-token"
                            },
                            "response": {
                                "body": {
                                    "status": 0,
                                    "status_message": "ok",
                                    "id": "pa:example-bot"
                                },
                                "account": "pa:example-bot"
                            },
                            "refused_responses": [
                                {
                                    "status": 2,
                                    "status_message": "invalidAuthToken"
                                }
                            ]
                        }
                    ]
                }
            }
        },
        "credentials": {
            "bot_token": {
                "type": "secret",
                "label": "Bot token",
                "permissions": "Use the authentication token assigned to your Viber bot.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bot token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.viber.com/docs/api/rest-bot-api/"
                ],
                "quote": "get_account_info"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
