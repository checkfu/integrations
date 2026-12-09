export default {
    "format": 1,
    "id": "kustomer",
    "name": "Kustomer",
    "reference": {
        "domain": "kustomer.com",
        "categories": [
            "customer-support"
        ],
        "settings": [
            {
                "id": "org",
                "label": "Kustomer organization subdomain",
                "placeholder": "fixture-org",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter the first label of the Kustomer organization address. The organization API host routes to its own region."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Kustomer API key",
                "permissions": "The key acts as a dedicated machine user. The current-user read works with any valid key and needs no extra role. Choose only the roles needed for additional use.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Have an administrator create a dedicated key under Settings, Security, API Keys in the intended organization."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{org}.api.kustomerapp.com/v1",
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
                    "request": "GET /users/current",
                    "expect": {
                        "data.type": "user"
                    },
                    "response_fields": [
                        "data.id"
                    ],
                    "account": "{data.id}",
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "org": "fixture-org"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture-org.api.kustomerapp.com/v1/users/current"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "get_current_user",
                            "response": {
                                "body": {
                                    "data": {
                                        "type": "user",
                                        "id": "fixture"
                                    }
                                },
                                "account": "fixture"
                            },
                            "rejected_settings": [
                                {
                                    "setting": "org",
                                    "value": "different.example"
                                }
                            ],
                            "refused_responses": [
                                {
                                    "data": {
                                        "type": "token",
                                        "id": "fixture"
                                    }
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /users/current",
                        "summary": "Read the user attached to the credential, including profile and contact fields, roles, account status, and password-policy flags."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.kustomer.com/api/access-management/get-current-user",
                    "https://developer.kustomer.com/docs/get-started/regions-and-base-urls"
                ],
                "quote": "No specific role is required"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.kustomer.com/docs/get-started/authentication",
                    "https://developer.kustomer.com/docs/get-started/api-keys-and-roles"
                ],
                "quote": "Every API request carries a bearer token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.kustomer_owner_machine_user",
                "detail": "Verify the machine-user ID with a dedicated key in its own organization. Exercise host and organization refusal without sending a real token to another organization."
            }
        ]
    }
};
