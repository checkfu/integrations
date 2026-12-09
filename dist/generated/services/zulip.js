export default {
    "format": 1,
    "id": "zulip",
    "name": "Zulip",
    "reference": {
        "domain": "zulip.com",
        "categories": [
            "chat",
            "communications"
        ],
        "settings": [
            {
                "id": "realm",
                "label": "Zulip Cloud organization",
                "placeholder": "fixture",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Use the organization label before zulipchat.com."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Zulip API credentials",
                "permissions": "The API key has the permissions of its user or bot. Use the role needed for the integration.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Zulip API email",
                        "secret": false
                    },
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the key associated with the Zulip API email from the intended organization."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{realm}.zulipchat.com/api/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{email}",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/me",
                    "response_fields": [
                        "user_id"
                    ],
                    "expect": {
                        "result": "success"
                    },
                    "account": "{user_id}",
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "email": "bot@example.com",
                                "token": "fixture"
                            },
                            "settings": {
                                "realm": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture.zulipchat.com/api/v1/users/me"
                            },
                            "auth_headers": {
                                "Authorization": "Basic Ym90QGV4YW1wbGUuY29tOmZpeHR1cmU="
                            },
                            "action": "get_current_user",
                            "response": {
                                "body": {
                                    "result": "success",
                                    "user_id": 5,
                                    "is_bot": true
                                },
                                "account": "5"
                            },
                            "setup_credentials": [],
                            "rejected_settings": [
                                {
                                    "setting": "realm",
                                    "value": "outside.example"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /users/me",
                        "response_media_type": "application/json",
                        "summary": "Read the profile of the credential's Zulip user or bot."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.zulip.com/api/get-own-user",
                    "https://docs.zulip.com/api/http-headers"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_credential_receipt",
                "detail": "Verify the hosted organization and user or bot key. Self-hosted origins require separate setup."
            }
        ]
    }
};
