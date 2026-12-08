export default {
    "format": 1,
    "id": "checkly",
    "name": "Checkly",
    "reference": {
        "domain": "checklyhq.com",
        "categories": [
            "monitoring"
        ],
        "settings": [
            {
                "id": "account_id",
                "label": "Checkly account ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the account ID from your Checkly API key settings."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Checkly API key",
                "permissions": "The key operates with its configured account access. These calls check the selected account and read its plan entitlements.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Checkly API key",
                        "secret": true,
                        "help": "Create an API key in the Checkly user settings or use an authorized service key for the selected account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.checklyhq.com/docs/api-reference/overview/",
                "base_url": "https://api.checklyhq.com/v1",
                "headers": {
                    "X-Checkly-Account": "{account_id}"
                },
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
                    "request": "GET /accounts/me",
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "read_account_entitlements",
                        "request": "GET /accounts/me/entitlements",
                        "summary": "Read the plan, locations and entitlements for the configured Checkly account."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.checklyhq.com/docs/api-reference/overview/"
                ],
                "quote": "Authentication to the API is performed using the Bearer auth method in the Authorization header and using the Account ID."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.checklyhq.com/docs/api-reference/overview/",
                    "https://api.checklyhq.com/openapi.json"
                ],
                "quote": "Fetch current account entitlements"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.checkly_owner_account_entitlements_receipt",
                "detail": "The catalog uses the account-scoped identity and entitlements routes from the current OpenAPI. A scoped owner key and a positive receipt from the selected account remain pending."
            }
        ]
    }
};
