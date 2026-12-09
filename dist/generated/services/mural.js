export default {
    "format": 1,
    "id": "mural",
    "name": "Mural",
    "reference": {
        "domain": "mural.co",
        "categories": [
            "design",
            "whiteboards"
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Mural OAuth user access token",
                "permissions": "Authorize a Mural application with the identity:read scope.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User access token",
                        "secret": true,
                        "help": "Obtain a fresh user access token from a Mural application using an authorization code grant. Tokens expire after 15 minutes by default."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.mural.co/public/reference/getcurrentmember",
                "base_url": "https://app.mural.co/api/public/v1",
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
                    "examples": [
                        {
                            "credential": "user_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://app.mural.co/api/public/v1/users/me"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "value": {
                                        "id": "u000000000000000000000000",
                                        "type": "member"
                                    }
                                },
                                "account": "u000000000000000000000000"
                            }
                        }
                    ],
                    "request": "GET /users/me",
                    "expect": {
                        "value.type": "member"
                    },
                    "response_fields": [
                        "value.id"
                    ],
                    "account": "{value.id}"
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.mural.co/public/reference/getcurrentmember"
                ],
                "quote": "Returns information for the currently authenticated user."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.mural.co/public/docs/oauth",
                    "https://developers.mural.co/public/reference/getcurrentmember"
                ],
                "quote": "Authorization scope: identity:read"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.mural_owner_identity",
                "detail": "Verify the member identity envelope with a real identity-scoped token. The receipt retains only the member ID. This check accepts a supplied access token and the owner must refresh it through Mural."
            }
        ]
    }
};
