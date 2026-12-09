export default {
    "format": 1,
    "id": "lever",
    "name": "Lever",
    "reference": {
        "domain": "lever.co",
        "categories": [
            "hr"
        ],
        "settings": [
            {
                "id": "user_id",
                "label": "Lever user ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Enter the ID of a recruiting team user the credential may read."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Lever API key",
                "permissions": "Use this key for internal workflows on an account with the Data API feature. Select only the single-user read when creating it. The enabled endpoint can read user records within its permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Have a Super Admin issue a dedicated key from Integrations and API in Lever Settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.lever.co/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{token}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/{user_id}",
                    "response_fields": [
                        "data.id"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "user_id": "00000000-0000-4000-8000-000000000000"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.lever.co/v1/users/00000000-0000-4000-8000-000000000000"
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZTo="
                            },
                            "action": "get_user",
                            "response": {
                                "body": {
                                    "data": {
                                        "id": "00000000-0000-4000-8000-000000000000"
                                    }
                                },
                                "account": null
                            },
                            "rejected_settings": [
                                {
                                    "setting": "user_id",
                                    "value": "../users"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_user",
                        "request": "GET /users/{user_id}",
                        "summary": "Read the selected recruiting user's profile, email, access role, account dates, and any linked IDs."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://hire.lever.co/developer/documentation"
                ],
                "quote": "This method returns the full user record for a single user."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://hire.lever.co/developer/documentation",
                    "https://hire.lever.co/developer/support",
                    "https://hire.lever.co/developer/partner"
                ],
                "quote": "providing an API key as the username and leaving the password blank"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.lever_owner_user_key",
                "detail": "Verify the selected user with a Super Admin-issued key for the documented production API host. Partner apps use OAuth and have a separate sandbox hostname. Qualify that flow and any alternate production host separately."
            }
        ]
    }
};
