export default {
    "format": 1,
    "id": "gorgias",
    "name": "Gorgias",
    "reference": {
        "domain": "gorgias.com",
        "categories": [
            "customer-support"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Gorgias helpdesk hostname",
                "host": {
                    "suffixes": [
                        "gorgias.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.gorgias\\.com$",
                "placeholder": "helpdesk.gorgias.com"
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Gorgias OAuth access token",
                "permissions": "The account:read scope permits reading account settings from the helpdesk that approved the app.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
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
                    "request": "GET /api/account",
                    "account": "{domain}"
                },
                "actions": [
                    {
                        "name": "get_helpdesk_account",
                        "request": "GET /api/account",
                        "summary": "Read the helpdesk's account status and settings, including business hours."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.gorgias.com/reference/get-account",
                    "https://developers.gorgias.com/reference/the-account-object",
                    "https://developers.gorgias.com/docs/oauth2-scopes"
                ],
                "quote": "account:read"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.gorgias.com/reference/authentication",
                    "https://developers.gorgias.com/docs/oauth2-bearer-token"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.gorgias_owner_account",
                "detail": "Verify the helpdesk account receipt with an OAuth app installed in a helpdesk."
            }
        ]
    }
};
