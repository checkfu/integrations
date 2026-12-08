export default {
    "format": 1,
    "id": "close",
    "name": "Close",
    "reference": {
        "domain": "close.com",
        "categories": [
            "crm"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "The key is scoped to one Close user and organization.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a key in Close Settings for the selected organization."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.close.com/api/resources/users/get-me",
                "base_url": "https://api.close.com/api/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /me/",
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /me/",
                        "summary": "Read the signed-in Close user and their organization memberships."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.close.com/api/overview/api-key-authentication/",
                    "https://developer.close.com/api/resources/users/get-me"
                ],
                "quote": "-u yourapikey:"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.close.com/api/resources/users/get-me"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.close_owner_read_receipt",
                "detail": "An owner-issued credential and a positive live read receipt remain pending."
            }
        ]
    }
};
