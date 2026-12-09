export default {
    "format": 1,
    "id": "vimeo",
    "name": "Vimeo",
    "reference": {
        "domain": "vimeo.com",
        "categories": [
            "video"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Vimeo authenticated access token",
                "permissions": "Use an authenticated member token with public scope to read the token holder's user URI.",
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
                "url": "https://developer.vimeo.com/api/reference/",
                "base_url": "https://api.vimeo.com",
                "headers": {
                    "Accept": "application/vnd.vimeo.user+json;version=3.4"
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
                                "url": "https://api.vimeo.com/me?fields=uri",
                                "headers": {
                                    "Accept": "application/vnd.vimeo.user+json;version=3.4"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "uri": "/users/1234"
                                },
                                "account": "/users/1234"
                            },
                            "action": "get_authorized_user"
                        }
                    ],
                    "request": "GET /me?fields=uri",
                    "account": "{uri}"
                },
                "actions": [
                    {
                        "name": "get_authorized_user",
                        "request": "GET /me?fields=uri",
                        "summary": "Read the authenticated member's Vimeo user URI."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.vimeo.com/api/reference/",
                    "https://developer.vimeo.com/api/authentication",
                    "https://developer.vimeo.com/api/common-formats"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vimeo_owner_user_receipt",
                "detail": "Confirm the filtered member result with a user-authorized token. An application-only token cannot read this endpoint."
            }
        ]
    }
};
