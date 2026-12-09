export default {
    "format": 1,
    "id": "gitea",
    "name": "Gitea",
    "reference": {
        "domain": "gitea.com",
        "categories": [
            "code-hosting"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Gitea API credentials",
                "permissions": "Use a token with read:user on the hosted instance.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a scoped token in User Settings, Applications."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://gitea.com/api/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user",
                    "response_fields": [
                        "id",
                        "login"
                    ],
                    "account": "{login}",
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://gitea.com/api/v1/user"
                            },
                            "auth_headers": {
                                "Authorization": "token fixture"
                            },
                            "action": "get_authenticated_user",
                            "response": {
                                "body": {
                                    "id": 24,
                                    "login": "fixture",
                                    "type": "User"
                                },
                                "account": "fixture"
                            },
                            "refused_responses": [
                                {
                                    "message": "token is required"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_authenticated_user",
                        "request": "GET /user",
                        "response_media_type": "application/json",
                        "summary": "Read the token owner's user profile."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.gitea.com/api/operations/user-get-current/",
                    "https://docs.gitea.com/development/api-usage/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_credential_receipt",
                "detail": "Use an owner token from gitea.com to check the route. Self-hosted instances require their own host and access review."
            }
        ]
    }
};
