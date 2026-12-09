export default {
    "format": 1,
    "id": "manychat",
    "name": "Manychat",
    "reference": {
        "domain": "manychat.com",
        "categories": [
            "marketing",
            "messaging"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Manychat account API key",
                "permissions": "Use an Account Public API key for the selected account with a connected Facebook page. The key is available on eligible paid plans.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Account API key",
                        "secret": true,
                        "help": "In the selected Manychat account, open Settings, then API, and generate the API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://api.manychat.com/swagger",
                "base_url": "https://api.manychat.com",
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
                    "request": "GET /fb/page/getInfo",
                    "expect": {
                        "status": "success"
                    },
                    "response_fields": [
                        "data.id",
                        "data.name"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.manychat.com/fb/page/getInfo"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "get_facebook_page",
                            "response": {
                                "body": {
                                    "status": "success",
                                    "data": {
                                        "id": 12345,
                                        "name": "Fixture"
                                    }
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "status": "error",
                                    "data": {
                                        "id": 12345,
                                        "name": "Fixture"
                                    }
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_facebook_page",
                        "request": "GET /fb/page/getInfo",
                        "summary": "Read the Facebook page attached to the authenticated Manychat account."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://api.manychat.com/swagger",
                    "https://api.manychat.com/swagger/compileJson?type=Page_API"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://help.manychat.com/en/articles/17742089-how-to-generate-a-token-for-the-manychat-api-and-where-to-get-parameters"
                ],
                "quote": "paste your API Key as a Bearer value"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.manychat_facebook_owner_page",
                "detail": "Verify the Page API response with an owner-issued key and an attached Facebook page. The Page API documents a numeric ID without a published precision bound. The receipt checks its presence."
            }
        ]
    }
};
