export default {
    "format": 1,
    "id": "recall-ai",
    "name": "Recall.ai",
    "reference": {
        "domain": "recall.ai",
        "categories": [
            "communications"
        ],
        "credentials": {
            "workspace_api_key": {
                "type": "secret",
                "label": "Recall.ai workspace API key",
                "permissions": "A developer or admin with workspace access can create this user-owned, workspace-scoped key. Keep the key in host custody. The API key can authorize other workspace operations beyond the daily usage read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Workspace API key",
                        "secret": true,
                        "help": "In the Recall.ai dashboard for the selected region and workspace, open Developers, then API Keys & Secrets."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Recall.ai workspace region",
                "help": "Select the region that issued the API key. Recall.ai deployments have separate credentials and resources.",
                "choices": [
                    {
                        "value": "us-east-1",
                        "label": "US East",
                        "hosts": {
                            "api": "us-east-1.recall.ai"
                        }
                    },
                    {
                        "value": "us-west-2",
                        "label": "US West",
                        "hosts": {
                            "api": "us-west-2.recall.ai"
                        }
                    },
                    {
                        "value": "eu-central-1",
                        "label": "Europe (Frankfurt)",
                        "hosts": {
                            "api": "eu-central-1.recall.ai"
                        }
                    },
                    {
                        "value": "ap-northeast-1",
                        "label": "Asia (Tokyo)",
                        "hosts": {
                            "api": "ap-northeast-1.recall.ai"
                        }
                    }
                ]
            },
            {
                "id": "usage_date",
                "label": "Bot usage date",
                "pattern": "^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])$",
                "placeholder": "2026-12-01",
                "help": "Enter one calendar date in YYYY-MM-DD format. Recall.ai measures usage for this UTC day."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.recall.ai/reference/billing_usage_retrieve",
                "base_url": "https://{region.api}/api/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "workspace_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z",
                    "response_fields": [
                        "bot_total"
                    ]
                },
                "actions": [
                    {
                        "name": "get_daily_bot_usage",
                        "request": "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z",
                        "summary": "Read total bot usage in seconds for the selected workspace and UTC date.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.recall.ai/reference/authentication",
                    "https://docs.recall.ai/docs/environments"
                ],
                "quote": "The Token prefix is optional, and can be safely omitted."
            },
            "region": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.recall.ai/docs/regions"
                ],
                "quote": "all API resources are region-local and must be accessed from the same region in which they were created."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.recall.ai/reference/billing_usage_retrieve",
                    "https://docs.recall.ai/reference/billing_usage_retrieve.md",
                    "https://docs.recall.ai/docs/calculating-usage"
                ],
                "quote": "Both bounds round up to UTC midnight, with exact midnights unchanged"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.recall.ai/docs/mcp",
                    "https://us-east-1.recall.ai/.well-known/oauth-protected-resource/mcp",
                    "https://us-east-1.recall.ai/.well-known/oauth-authorization-server/mcp"
                ],
                "quote": "Each key can be limited to one workspace and only the MCP capabilities that person or agent needs."
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.recall.ai/docs/authenticating-requests-from-recallai",
                    "https://docs.recall.ai/v1.10/docs/status-change-webhooks-setup-verification",
                    "https://docs.recall.ai/reference/webhooks-overview"
                ],
                "quote": "Must be the raw body from the request"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.recall_daily_usage_owner_receipt",
                "detail": "The exact bounded read returned 401 without credentials on all four regional hosts. Recall.ai documents a 200 with the required numeric bot_total and no workspace identity. The inclusive bound begins at the selected UTC midnight. The exclusive bound is one second later, so Recall.ai rounds it to the next UTC midnight. The authentication guide allows an unprefixed key, and the endpoint schema calls for Token. This setup sends Token. The embedded OpenAPI is source evidence. A positive live owner receipt remains pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.recall_least_privilege_consented_connection",
                "detail": "Recall.ai documents hosted MCP in all four regions. Each anonymous initialize advertised mcp.read, mcp.write, and mcp.dev together, and the scoped issuer metadata advertises S256 and dynamic registration. A signed-in OAuth connection can reach the billing accounts available to that user. The vendor separately documents regional workspace-limited Bearer MCP keys with individual capabilities. A scoped key or consent with the intended restricted tool set remains unqualified."
            },
            {
                "surface": "events",
                "needs": "events.recall_signed_fixture_and_managed_lifecycle",
                "detail": "Newer workspaces use a workspace verification secret and webhook headers. Legacy Svix endpoints for accounts created before December 15, 2025 use their endpoint secret and svix headers. Recall.ai documents HMAC-SHA256 over the delivery ID, timestamp, and raw body with a whsec_ base64 key. Sample headers and verifier code are available. A complete matching signed fixture and a managed endpoint lifecycle remain pending."
            }
        ]
    }
};
