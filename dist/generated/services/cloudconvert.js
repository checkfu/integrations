export default {
    "format": 1,
    "id": "cloudconvert",
    "name": "CloudConvert",
    "reference": {
        "domain": "cloudconvert.com",
        "categories": [
            "files"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "CloudConvert API key",
                "permissions": "Use a key with the user.read scope to read account details and remaining credits.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create an API key in the CloudConvert dashboard and select user.read."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://cloudconvert.com/docs/api-reference/users",
                "base_url": "https://api.cloudconvert.com/v2",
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
                    "request": "GET /users/me",
                    "account": "{data.username}",
                    "response_fields": [
                        "data.username"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /users/me",
                        "summary": "Read the current user's account and remaining credits."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudconvert.com/docs/getting-started/introduction",
                    "https://cloudconvert.com/docs/api-reference/users"
                ],
                "quote": "Bearer API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudconvert.com/docs/api-reference/users"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.cloudconvert_owner_read_receipt",
                "detail": "An authorized account key and a positive live read receipt remain pending."
            }
        ]
    }
};
