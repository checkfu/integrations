export default {
    "format": 1,
    "id": "revenuecat",
    "name": "RevenueCat",
    "reference": {
        "domain": "revenuecat.com",
        "categories": [
            "payments",
            "analytics"
        ],
        "credentials": {
            "developer_key": {
                "type": "secret",
                "label": "RevenueCat v2 developer API key",
                "permissions": "Grant project_configuration:projects:read and limit the key to the intended projects.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Developer API key",
                        "secret": true,
                        "help": "Create a developer API key for REST API v2 in RevenueCat. Its access also follows your collaborator permissions."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.revenuecat.com/docs/api-v2/project",
                "base_url": "https://api.revenuecat.com/v2",
                "accepts": [
                    {
                        "credential": "developer_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /projects?limit=1",
                    "expect": {
                        "object": "list"
                    },
                    "response_fields": [
                        "items",
                        "url"
                    ],
                    "examples": [
                        {
                            "credential": "developer_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.revenuecat.com/v2/projects?limit=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "object": "list",
                                    "items": [],
                                    "next_page": null,
                                    "url": "/v2/projects"
                                },
                                "account": null
                            },
                            "action": "list_first_project"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_project",
                        "request": "GET /projects?limit=1",
                        "summary": "Read the first accessible project's ID, name, creation time and icon URLs."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.revenuecat.com/docs/api-v2/project"
                ],
                "quote": "project_configuration:projects:read"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.revenuecat.com/docs/api-v2.md",
                    "https://www.revenuecat.com/docs/welcome/authentication"
                ],
                "quote": "Authorization: Bearer YOUR_REVENUECAT_API_KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.revenuecat_owner_first_project",
                "detail": "Verify the first-project receipt with an owner-approved developer key scoped to the intended projects. An empty list is a valid receipt."
            }
        ]
    }
};
