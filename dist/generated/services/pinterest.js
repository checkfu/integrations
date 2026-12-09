export default {
    "format": 1,
    "id": "pinterest",
    "name": "Pinterest",
    "reference": {
        "domain": "pinterest.com",
        "categories": [
            "social"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.pinterest.com/v5",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user_account",
                    "account": "{username}",
                    "response_fields": [
                        "username"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.pinterest.com/v5/user_account"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "username": "fixture"
                                },
                                "account": "fixture"
                            },
                            "action": "read_user_account"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_user_account",
                        "request": "GET /user_account",
                        "summary": "Read the profile associated with the current Pinterest access token."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use an access token with the user_accounts:read scope.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.pinterest.com/docs/api/v5/user_account-get/",
                    "https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/"
                ],
                "quote": "user_accounts:read"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
