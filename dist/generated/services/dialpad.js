export default {
    "format": 1,
    "id": "dialpad",
    "name": "Dialpad",
    "reference": {
        "domain": "dialpad.com",
        "categories": [
            "communications"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Dialpad company API key",
                "permissions": "A company admin issues the key. Use a key that can read the company record.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Company API key",
                        "secret": true,
                        "help": "Create a company API key in Dialpad admin settings and choose its scopes."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.dialpad.com/reference/companyget",
                "base_url": "https://dialpad.com/api/v2",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /company",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_company",
                        "request": "GET /company",
                        "summary": "Read the company record associated with the Dialpad API key."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.dialpad.com/docs/authentication-basics",
                    "https://developers.dialpad.com/reference/companyget"
                ],
                "quote": "Bearer"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.dialpad.com/reference/companyget"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.dialpad_owner_read_receipt",
                "detail": "An authorized account key and a positive live read receipt remain pending."
            }
        ]
    }
};
