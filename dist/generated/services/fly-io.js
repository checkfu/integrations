export default {
    "format": 1,
    "id": "fly-io",
    "name": "Fly.io",
    "reference": {
        "domain": "fly.io",
        "categories": [
            "hosting"
        ],
        "settings": [
            {
                "id": "organization",
                "label": "Fly organization slug",
                "placeholder": "personal",
                "pattern": "^[a-z0-9][a-z0-9-]{0,62}$",
                "help": "Use the slug shown for the Fly.io organization whose Apps this token can read."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Machines API token",
                "permissions": "Use a Fly access token with permission to list apps in the configured organization.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Access token",
                        "secret": true,
                        "help": "Use a Fly access token that can read the selected organization's Apps."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.fly.io/machines/api/apps-resource/",
                "base_url": "https://api.machines.dev/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /apps?org_slug={organization}",
                    "response_fields": [
                        "apps",
                        "total_apps"
                    ]
                },
                "actions": [
                    {
                        "name": "get_app",
                        "request": "GET /apps/{app_name}",
                        "summary": "Read the status and organization of a Fly App.",
                        "input": {
                            "app_name": {
                                "type": "string",
                                "description": "The name of the Fly App."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.fly.io/machines/api/",
                    "https://docs.fly.io/machines/api/apps-resource/"
                ],
                "quote": "Authorization: Bearer"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.fly.io/machines/api/apps-resource/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.fly_io_owner_read_receipt",
                "detail": "An owner-issued credential and a positive live read receipt remain pending."
            }
        ]
    }
};
