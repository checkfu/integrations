export default {
    "format": 1,
    "id": "wistia",
    "name": "Wistia",
    "reference": {
        "domain": "wistia.com",
        "categories": [
            "video"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Wistia Data API token",
                "permissions": "Use an account API token authorized for the current-account endpoint.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Wistia API token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.wistia.com/reference/getaccountdetails",
                "base_url": "https://api.wistia.com/modern",
                "headers": {
                    "Accept": "application/json",
                    "X-Wistia-API-Version": "2026-11"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.wistia.com/modern/account",
                                "headers": {
                                    "X-Wistia-API-Version": "2026-11"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": 42,
                                    "name": "Fixture video account"
                                },
                                "account": "42"
                            },
                            "action": "get_current_account",
                            "denied_status": 403
                        }
                    ],
                    "request": "GET /account",
                    "account": "{id}",
                    "response_fields": [
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_account",
                        "request": "GET /account",
                        "response_media_type": "application/json",
                        "summary": "Read the authorized Wistia account's name, URL, and media counts."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.wistia.com/reference/getaccountdetails.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.wistia_owner_token_receipt",
                "detail": "Verify the current-account response with an owner-supplied Data API token. Wistia rejects expiring tokens created with authorizations on this endpoint."
            }
        ]
    }
};
