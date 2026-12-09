export default {
    "format": 1,
    "id": "unbounce",
    "name": "Unbounce",
    "reference": {
        "domain": "unbounce.com",
        "categories": [
            "marketing",
            "website-builder"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Unbounce OAuth access token",
                "permissions": "Uses the access granted by the signed-in Unbounce user. The check reads only the authenticated user record.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.unbounce.com/api_reference/",
                "base_url": "https://api.unbounce.com",
                "headers": {
                    "Accept": "application/vnd.unbounce.api.v0.4+json"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.unbounce.com/users/self",
                                "headers": {
                                    "Accept": "application/vnd.unbounce.api.v0.4+json"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "1460053"
                                },
                                "account": "1460053"
                            },
                            "action": "get_current_user"
                        }
                    ],
                    "request": "GET /users/self",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /users/self",
                        "response_media_type": "application/vnd.unbounce.api.v0.4+json",
                        "summary": "Read the authenticated Unbounce user's profile."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.unbounce.com/getting_started/",
                    "https://developer.unbounce.com/api_reference/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.unbounce_owner_identity_receipt",
                "detail": "Confirm the authenticated user using an approved Unbounce OAuth access token."
            }
        ]
    }
};
