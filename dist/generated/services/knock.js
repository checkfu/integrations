export default {
    "format": 1,
    "id": "knock",
    "name": "Knock",
    "reference": {
        "domain": "knock.app",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Knock region",
                "default": "us",
                "help": "Choose the region where the Knock account resides.",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "control.knock.app"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "control.eu.knock.app"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "service_token": {
                "type": "secret",
                "label": "Knock management service token",
                "permissions": "Give the token read access to workflows in the account's default environment. The token can reach other resources allowed by its assigned access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Service token",
                        "secret": true,
                        "help": "Create a restricted token under Settings, Service tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.knock.app/mapi-reference/workflows/list",
                "base_url": "https://{region.api}/v1",
                "accepts": [
                    {
                        "credential": "service_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /workflows?limit=1",
                    "response_fields": [
                        "entries"
                    ]
                },
                "actions": [
                    {
                        "name": "list_workflows",
                        "request": "GET /workflows?limit=20",
                        "summary": "Read up to twenty workflow definitions in the account's default environment, including steps, templates, triggers and conditions when present."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.knock.app/developer-tools/service-tokens",
                    "https://docs.knock.app/mapi-reference/overview"
                ],
                "quote": "Bearer authentication mechanism using a service token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.knock.app/mapi-reference/overview",
                    "https://docs.knock.app/mapi-reference/workflows/list",
                    "https://docs.knock.app/manage-your-account/data-residency"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.knock_owner_read_receipt",
                "detail": "A management service token with workflow access is needed to verify a live response."
            },
            {
                "surface": "api",
                "needs": "openapi.knock_management_import",
                "detail": "The vendor publishes a management document. A scoped host import has not been qualified."
            }
        ]
    }
};
