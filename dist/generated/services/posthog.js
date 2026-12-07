export default {
    "format": 1,
    "id": "posthog",
    "name": "PostHog",
    "reference": {
        "domain": "posthog.com",
        "categories": [
            "analytics"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.posthog.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://{region}.posthog.com",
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
                    "request": "GET /api/users/@me/",
                    "account": "{email}"
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /api/users/@me/",
                        "summary": "Get the authenticated user (Retrieve users with @me as the uuid); needs the user:read scope."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "PostHog Cloud region",
                "placeholder": "us",
                "help": "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.",
                "pattern": "^(us|eu)$"
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Personal API key",
                "permissions": "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API key",
                        "secret": true,
                        "help": "Create one under Personal API keys in your PostHog account settings, choosing only the scopes you need (the MCP Server preset for the MCP server). The value is shown once. Needs the user:read scope for the connection check."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://posthog.com/docs",
                    "https://posthog.com/pricing",
                    "https://posthog.com/handbook/brand/assets.md",
                    "https://posthog.com/handbook/brand/foundations.md",
                    "https://brand.posthog.com/logo",
                    "https://brand.posthog.com/catalog.json"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://posthog.com/docs/api/personal-api-keys.md",
                    "https://posthog.com/docs/model-context-protocol/faq"
                ]
            },
            "settings": {
                "read": "2026-11-29",
                "from": [
                    "https://posthog.com/docs/api"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://posthog.com/docs/api",
                    "https://posthog.com/docs/api/users"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://posthog.com/docs/model-context-protocol",
                    "https://posthog.com/docs/model-context-protocol/faq"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://posthog.com/docs/data-pipelines/destinations/webhook"
                ]
            }
        }
    }
};
