export default {
    "format": 1,
    "id": "stytch",
    "name": "Stytch",
    "reference": {
        "domain": "stytch.com",
        "categories": [
            "authentication"
        ],
        "settings": [
            {
                "id": "environment",
                "label": "Stytch project environment",
                "default": "test",
                "choices": [
                    {
                        "value": "test",
                        "label": "Test",
                        "hosts": {
                            "api": "test.stytch.com"
                        }
                    },
                    {
                        "value": "live",
                        "label": "Live",
                        "hosts": {
                            "api": "api.stytch.com"
                        }
                    }
                ]
            },
            {
                "id": "user_id",
                "label": "Consumer user ID",
                "placeholder": "user-test-00000000-0000-4000-8000-000000000000",
                "pattern": "^user-(test|live)-[A-Za-z0-9-]{8,80}$",
                "help": "Copy a Stytch Consumer user ID from the same project environment."
            }
        ],
        "credentials": {
            "project_secret": {
                "type": "secret",
                "label": "Stytch project ID and secret",
                "permissions": "The Consumer project credentials can access user data and other operations on the selected project. The check reads the ID of one known user.",
                "fields": [
                    {
                        "id": "project_id",
                        "label": "Project ID",
                        "secret": false
                    },
                    {
                        "id": "secret",
                        "label": "Project secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://stytch.com/docs/api-reference/consumer/api/users/get-user",
                "base_url": "https://{environment.api}/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "project_secret",
                        "send": {
                            "basic": {
                                "username": "{project_id}",
                                "password": "{secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "project_secret",
                            "settings": {
                                "environment": "test",
                                "user_id": "user-test-00000000-0000-4000-8000-000000000000"
                            },
                            "credential_values": {
                                "project_id": "fixture-project",
                                "secret": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://test.stytch.com/v1/users/user-test-00000000-0000-4000-8000-000000000000"
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZS1wcm9qZWN0OmZpeHR1cmU="
                            },
                            "setup_credentials": [],
                            "response": {
                                "body": {
                                    "user_id": "user-test-00000000-0000-4000-8000-000000000000"
                                },
                                "account": "user-test-00000000-0000-4000-8000-000000000000"
                            },
                            "denied_status": 400
                        }
                    ],
                    "request": "GET /users/{user_id}",
                    "account": "{user_id}"
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://stytch.com/docs/api-reference/consumer/api/users/get-user",
                    "https://raw.githubusercontent.com/stytchauth/stytch-node/main/lib/shared/client.ts"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.stytch_owner_consumer_receipt",
                "detail": "Verify the two-part credential with a known user in an authorized Consumer project. B2B uses a separate API."
            }
        ]
    }
};
