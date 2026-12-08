export default {
    "format": 1,
    "id": "lucid",
    "name": "Lucid",
    "reference": {
        "domain": "lucid.co",
        "categories": [
            "whiteboards"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Lucid API key",
                "permissions": "Assign the AccountReadonly grant to a dedicated key for the intended account. A licensed Lucid account and access to developer tools are required, and the Lucid administrator can disable key creation.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate the key in the intended Lucid account's developer settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.lucid.co/v1",
                "headers": {
                    "Lucid-Api-Version": "1"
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
                    "request": "GET /accounts/me",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_account",
                        "request": "GET /accounts/me",
                        "summary": "Read the authenticated Lucid account's ID, name, and enabled account features."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.lucid.co/reference/getaccountinformation"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.lucid.co/docs/api-keys",
                    "https://developer.lucid.co/reference/using-the-key",
                    "https://developer.lucid.co/reference/headers"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.lucid_owner_account_key",
                "detail": "Verify an AccountReadonly key against the intended account and its expected account ID."
            }
        ]
    }
};
