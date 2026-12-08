export default {
    "format": 1,
    "id": "fivetran",
    "name": "Fivetran",
    "reference": {
        "domain": "fivetran.com",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Scoped API key and secret",
                "permissions": "Grant the scoped API key access to read users in the selected Fivetran account.",
                "two_secrets": {
                    "fields": [
                        "key",
                        "secret"
                    ],
                    "reason": "Each request uses the key ID as the HTTP Basic username and the key secret as the password.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a scoped API key in Fivetran and copy both values when they are shown."
                    },
                    {
                        "id": "secret",
                        "label": "API secret",
                        "secret": true,
                        "help": "Paste the secret shown with this API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users",
                "base_url": "https://api.fivetran.com/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": "{secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /users?limit=1",
                    "expect": {
                        "code": "Success"
                    },
                    "response_fields": [
                        "data.items"
                    ]
                },
                "actions": [
                    {
                        "name": "list_users",
                        "request": "GET /users",
                        "summary": "List the users the scoped key can read in the Fivetran account.",
                        "input": {
                            "limit": {
                                "type": "integer",
                                "description": "Maximum number of users in one page."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://fivetran.com/docs/developer-resources/rest-api/getting-started/authentication",
                    "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users"
                ],
                "quote": "Authorization: Basic <base64(api_key:api_secret)>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.fivetran_owner_read_receipt",
                "detail": "An owner-issued credential and a positive live read receipt remain pending."
            }
        ]
    }
};
