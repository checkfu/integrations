export default {
    "format": 1,
    "id": "tiktok",
    "name": "TikTok",
    "reference": {
        "domain": "tiktok.com",
        "categories": [
            "social",
            "video"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "TikTok user access token",
                "permissions": "Use a user-authorized token with user.info.basic to read the current application's user ID.",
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
                "url": "https://developers.tiktok.com/docs/en/tiktok-api-v2-get-user-info",
                "base_url": "https://open.tiktokapis.com",
                "headers": {
                    "Accept": "application/json"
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
                                "url": "https://open.tiktokapis.com/v2/user/info/?fields=open_id"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "user": {
                                            "open_id": "fixture-user"
                                        }
                                    },
                                    "error": {
                                        "code": "ok"
                                    }
                                },
                                "account": "fixture-user"
                            },
                            "action": "get_authorized_user"
                        }
                    ],
                    "request": "GET /v2/user/info/?fields=open_id",
                    "expect": {
                        "error.code": "ok"
                    },
                    "account": "{data.user.open_id}"
                },
                "actions": [
                    {
                        "name": "get_authorized_user",
                        "request": "GET /v2/user/info/?fields=open_id",
                        "response_media_type": "application/json",
                        "summary": "Read the consenting user's app-scoped ID."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.tiktok.com/docs/en/tiktok-api-v2-get-user-info",
                    "https://developers.tiktok.com/docs/en/tiktok-api-scopes"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.tiktok_owner_user_info",
                "detail": "Confirm the app-scoped user ID using a consenting user and an approved application."
            }
        ]
    }
};
