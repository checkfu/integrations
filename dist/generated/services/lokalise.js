export default {
    "format": 1,
    "id": "lokalise",
    "name": "Lokalise",
    "reference": {
        "domain": "lokalise.com",
        "categories": [
            "productivity"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Lokalise project ID",
                "placeholder": "1234567890.12345678",
                "pattern": "^[A-Fa-f0-9]{1,64}\\.[0-9]{1,32}$",
                "help": "Enter the identifier of one existing Lokalise project that this account can administer."
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Lokalise personal API token",
                "permissions": "Use a read-only token. Access follows the caller's permissions in the selected project. The vendor requires an admin role in that project when using a personal API token.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Read-only API token",
                        "secret": true,
                        "help": "Generate a read-only token in Personal Profile, then API tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.lokalise.com/api2",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "X-Api-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /projects/{project_id}",
                    "response_fields": [
                        "project_id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_project",
                        "request": "GET /projects/{project_id}",
                        "summary": "Read the selected project's name, settings, base language, statistics, team identifiers, and creator ID and email."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.lokalise.com/reference/retrieve-a-project",
                    "https://developers.lokalise.com/reference/workflows",
                    "https://raw.githubusercontent.com/lokalise/node-lokalise-api/master/src/interfaces/project.ts"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.lokalise.com/reference/api-authentication"
                ],
                "quote": "read-only or read/write"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.lokalise.com/reference/webhooks",
                    "https://developers.lokalise.com/docs/webhooks-guide",
                    "https://developers.lokalise.com/docs/webhook-events"
                ],
                "quote": "X-Secret"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.lokalise_owner_project",
                "detail": "Verify a real read-only token against an administered project. Hosted OAuth app registration and requested scopes remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.lokalise_delivery_proof",
                "detail": "The vendor publishes delivery payloads that authenticate with a shared endpoint token. Replay those examples and verify the selected project's endpoint binding and registration lifecycle before enabling routing."
            }
        ]
    }
};
