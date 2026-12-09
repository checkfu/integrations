export default {
    "format": 1,
    "id": "mastodon",
    "name": "Mastodon",
    "reference": {
        "domain": "joinmastodon.org",
        "categories": [
            "social"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Mastodon instance hostname",
                "help": "Enter the public HTTPS hostname where your Mastodon user token was issued.",
                "host": {
                    "owner_named": true
                },
                "pattern": "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$"
            }
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Mastodon user access token",
                "permissions": "Use the profile scope when supported. On an older instance that lists read:accounts, use that scope.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User access token",
                        "secret": true,
                        "help": "Authorize an OAuth application as the user in the selected Mastodon instance and use its user access token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.joinmastodon.org/methods/accounts/",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v1/accounts/verify_credentials",
                    "account": "{id}",
                    "response_fields": [
                        "id",
                        "username",
                        "source"
                    ],
                    "examples": [
                        {
                            "credential": "user_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "host": "mastodon.social"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://mastodon.social/api/v1/accounts/verify_credentials"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "get_current_account",
                            "response": {
                                "body": {
                                    "id": "1080257",
                                    "username": "fixture",
                                    "source": {
                                        "note": ""
                                    }
                                },
                                "account": "1080257"
                            },
                            "rejected_settings": [
                                {
                                    "setting": "host",
                                    "value": "127.0.0.1"
                                },
                                {
                                    "setting": "host",
                                    "value": "localhost"
                                },
                                {
                                    "setting": "host",
                                    "value": "mastodon.social/elsewhere"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_account",
                        "request": "GET /api/v1/accounts/verify_credentials",
                        "summary": "Read the token owner’s profile and account preferences on the selected Mastodon instance."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.joinmastodon.org/methods/accounts/#verify_credentials",
                    "https://docs.joinmastodon.org/entities/Account/"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.joinmastodon.org/api/oauth-scopes/",
                    "https://docs.joinmastodon.org/client/authorized/"
                ],
                "quote": "Authorization: Bearer <access_token>"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.mastodon_owner_profile",
                "detail": "Verify a user token in its issuing instance. The public mastodon.social endpoint rejects anonymous requests."
            }
        ]
    }
};
