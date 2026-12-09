export default {
    "format": 1,
    "id": "rollbar",
    "name": "Rollbar",
    "reference": {
        "domain": "rollbar.com",
        "categories": [
            "error-monitoring"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Rollbar project ID",
                "help": "Enter the numeric ID of the project you want to check under the selected Rollbar account.",
                "placeholder": "123456",
                "pattern": "^[1-9][0-9]{0,9}$"
            }
        ],
        "credentials": {
            "account_read": {
                "type": "secret",
                "label": "Rollbar Account Access Token",
                "permissions": "Use a token with the read scope and access to the selected project.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Issue a read-scoped token in Rollbar's account settings or use a personal access token with the necessary project access."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.rollbar.com/reference/get-a-project",
                "base_url": "https://api.rollbar.com/api/1",
                "accepts": [
                    {
                        "credential": "account_read",
                        "send": {
                            "header": "X-Rollbar-Access-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /project/{project_id}",
                    "expect": {
                        "err": 0
                    },
                    "response_fields": [
                        "result.id",
                        "result.name"
                    ],
                    "examples": [
                        {
                            "credential": "account_read",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.rollbar.com/api/1/project/123456"
                            },
                            "auth_headers": {
                                "X-Rollbar-Access-Token": "fixture"
                            },
                            "response": {
                                "body": {
                                    "err": 0,
                                    "result": {
                                        "id": 123456,
                                        "name": "Fixture"
                                    }
                                },
                                "account": null
                            },
                            "settings": {
                                "project_id": "123456"
                            }
                        }
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.rollbar.com/reference/get-a-project",
                    "https://docs.rollbar.com/reference/get-a-project.md"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.rollbar.com/reference/getting-started-1",
                    "https://docs.rollbar.com/docs/access-tokens"
                ],
                "quote": "X-Rollbar-Access-Token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.rollbar_owner_project",
                "detail": "Verify the authorized project result using an account token. The receipt confirms the response shape without projecting the numeric project ID. The raw project response also contains integration settings and has no named action."
            }
        ]
    }
};
