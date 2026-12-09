export default {
    "format": 1,
    "id": "youtrack",
    "name": "YouTrack",
    "reference": {
        "domain": "jetbrains.com",
        "categories": [
            "issue-tracking"
        ],
        "settings": [
            {
                "id": "site_host",
                "label": "YouTrack Cloud host",
                "placeholder": "example.youtrack.cloud",
                "host": {
                    "suffixes": [
                        "youtrack.cloud"
                    ]
                },
                "help": "Enter your YouTrack Cloud instance hostname."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{site_host}",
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
                    "request": "GET /api/users/me?fields=id%2Clogin",
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "site_host": "example.youtrack.cloud"
                            },
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://example.youtrack.cloud/api/users/me?fields=id%2Clogin"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "id": "1-7",
                                    "login": "fixture"
                                },
                                "account": "1-7"
                            },
                            "action": "read_current_user"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_current_user",
                        "request": "GET /api/users/me?fields=id%2Clogin",
                        "summary": "Read the current YouTrack user's ID and login."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a permanent token for the configured YouTrack Cloud instance. Its effective permissions are those of the user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.jetbrains.com/help/youtrack/devportal/operations-api-users-me.html",
                    "https://www.jetbrains.com/help/youtrack/devportal/api-log-in-to-youtrack.html"
                ],
                "quote": "Permanent Token Authorization"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.self_hosted_base_path",
                "detail": "This definition covers YouTrack Cloud. Self-hosted origins and installations under a configurable base path need separate verification."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
