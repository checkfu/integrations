export default {
    "format": 1,
    "id": "uptimerobot",
    "name": "UptimeRobot",
    "reference": {
        "domain": "uptimerobot.com",
        "categories": [
            "monitoring"
        ],
        "credentials": {
            "read_key": {
                "type": "secret",
                "label": "UptimeRobot read-only API key",
                "permissions": "Read the account's monitoring status.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Read-only API key",
                        "secret": true
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to UptimeRobot MCP",
                "discover": "https://mcp.uptimerobot.com/mcp",
                "registration": "dynamic",
                "permissions": "Select mcp:read for monitoring queries.",
                "client": {
                    "setup": [
                        "Select mcp:read to limit the connection to read access."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.uptimerobot.com/v3",
                "accepts": [
                    {
                        "credential": "read_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /tags?limit=1"
                },
                "actions": [
                    {
                        "name": "get_monitor_uptime",
                        "request": "GET /monitors/{monitor_id}/stats/uptime",
                        "summary": "Read one monitor's uptime statistics for the last 24 hours."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.uptimerobot.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "read_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://uptimerobot.com/blog/introducing-the-uptimerobot-v3-api/"
                ],
                "quote": "v3 supports bearer tokens (JWT) passed in the Authorization header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://cdn.uptimerobot.com/api/openapi.yaml",
                    "https://help.uptimerobot.com/en/articles/11358543-how-to-group-monitors-uptimerobot"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.uptimerobot.com/en/articles/12928342-uptimerobot-mcp-integration-guide",
                    "https://mcp.uptimerobot.com/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.uptimerobot.com/en/articles/14498593-webhook-integration"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.shared_header",
                "detail": "Team and Scale can configure webhooks carrying receiver-selected static headers."
            },
            {
                "surface": "api",
                "needs": "api.sensitive_response_fields",
                "detail": "Full monitor and integration responses can include configured credentials. The curated action reads only uptime statistics."
            }
        ]
    }
};
