export default {
    "format": 1,
    "id": "ticktick",
    "name": "TickTick",
    "reference": {
        "domain": "ticktick.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "TickTick project ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "6226ff9877acee87727f6bca",
                "help": "Copy the ID of the project the token may read."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "TickTick OAuth access token",
                "permissions": "Use a user-authorized token with tasks:read access to the selected project.",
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
                "url": "https://developer.ticktick.com/docs/openapi.md",
                "base_url": "https://api.ticktick.com/open/v1",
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
                            "settings": {
                                "project_id": "6226ff9877acee87727f6bca"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.ticktick.com/open/v1/project/6226ff9877acee87727f6bca"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "6226ff9877acee87727f6bca",
                                    "name": "Example list",
                                    "kind": "TASK"
                                },
                                "account": "6226ff9877acee87727f6bca"
                            },
                            "action": "get_project"
                        }
                    ],
                    "request": "GET /project/{project_id}",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_project",
                        "request": "GET /project/{project_id}",
                        "response_media_type": "application/json",
                        "summary": "Read the configured project's metadata."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.ticktick.com/docs/openapi.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ticktick_owner_project_receipt",
                "detail": "Verify the documented project result with a user-authorized token for a known project."
            }
        ]
    }
};
