export default {
    "format": 1,
    "id": "drip",
    "name": "Drip",
    "reference": {
        "domain": "drip.com",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Drip API token",
                "permissions": "This key acts with the permissions of its Drip user. The catalog reads account metadata.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API token",
                        "secret": true,
                        "help": "Copy the API token from your Drip user settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.drip.com/",
                "base_url": "https://api.getdrip.com/v2",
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
                    "request": "GET /accounts",
                    "response_fields": [
                        "accounts"
                    ]
                },
                "actions": [
                    {
                        "name": "list_accounts",
                        "request": "GET /accounts",
                        "summary": "List the Drip accounts visible to the token."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.drip.com/"
                ],
                "quote": "basic_auth(\"YOUR_API_KEY\", \"\")"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.drip.com/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.drip_owner_read_receipt",
                "detail": "An authorized account key and a positive live read receipt remain pending."
            }
        ]
    }
};
