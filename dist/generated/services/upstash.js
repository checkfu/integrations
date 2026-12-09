export default {
    "format": 1,
    "id": "upstash",
    "name": "Upstash",
    "reference": {
        "domain": "upstash.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "endpoint",
                "label": "Upstash Redis REST hostname",
                "host": {
                    "suffixes": [
                        "upstash.io"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.upstash\\.io$",
                "placeholder": "fixture.upstash.io",
                "help": "Copy the hostname alone from your database's HTTPS REST endpoint."
            }
        ],
        "credentials": {
            "rest_token": {
                "type": "secret",
                "label": "Upstash Redis REST token",
                "permissions": "Use the REST token issued for the selected database. The credential check and named action only run PING.",
                "fields": [
                    {
                        "id": "token",
                        "label": "REST token",
                        "secret": true,
                        "help": "In your Upstash database, open Connect, select REST, and copy the REST token."
                    }
                ]
            },
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Upstash",
                "permissions": "Choose a read-only grant and the intended account or team during consent.",
                "discover": "https://mcp.upstash.com/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{endpoint}",
                "url": "https://upstash.com/docs/redis/features/restapi",
                "accepts": [
                    {
                        "credential": "rest_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /ping",
                    "expect": {
                        "result": "PONG"
                    }
                },
                "actions": [
                    {
                        "name": "ping",
                        "request": "GET /ping",
                        "response_media_type": "application/json",
                        "summary": "Check the connection to this Redis database and return PONG."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.upstash.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://upstash.com/docs/redis/features/restapi"
                ],
                "quote": "You need to add a header to your API requests as"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://upstash.com/docs/redis/features/restapi",
                    "https://upstash.com/docs/redis/commands/connection/ping"
                ],
                "quote": "Use PING to check that the connection and the server are alive."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://upstash.com/docs/agent-resources/mcp",
                    "https://upstash.com/docs/redis/sdks/mcp",
                    "https://mcp.upstash.com/.well-known/oauth-protected-resource/mcp",
                    "https://clerk.upstash.com/.well-known/oauth-authorization-server"
                ],
                "quote": "redis_run_command"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.upstash_read_only_token_receipt",
                "detail": "The vendor-issued temporary Redis database returned 401 for anonymous GET /ping and 200 with PONG using the supplied REST token. A dedicated read-only token from an owned database remains unverified. The named read sends a fixed command without user-supplied keys."
            },
            {
                "surface": "mcp",
                "needs": "mcp.upstash_scoped_management_tools",
                "detail": "The hosted management MCP documents read-only OAuth and key modes, feature filtering and a read-command allowlist. Its separate stdio server is scoped to one Redis database. Verify hosted consent and the resulting read-only tool permissions before offering setup."
            }
        ]
    }
};
