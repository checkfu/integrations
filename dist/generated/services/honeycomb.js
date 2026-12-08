export default {
    "format": 1,
    "id": "honeycomb",
    "name": "Honeycomb",
    "reference": {
        "domain": "honeycomb.io",
        "categories": [
            "monitoring",
            "analytics"
        ],
        "credentials": {
            "configuration_key": {
                "type": "secret",
                "label": "Honeycomb configuration API key",
                "permissions": "Use a configuration key for the intended environment. The auth endpoint reads metadata and the grants on that key.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Configuration API key",
                        "secret": true
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Honeycomb MCP",
                "discover": "https://{region.mcp}/mcp",
                "registration": "client_id_document",
                "permissions": "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.",
                "client": {
                    "setup": [
                        "Choose the same region as your Honeycomb team and complete browser consent."
                    ]
                }
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Honeycomb region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.honeycomb.io",
                            "mcp": "mcp.honeycomb.io"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.eu1.honeycomb.io",
                            "mcp": "mcp.eu1.honeycomb.io"
                        }
                    }
                ]
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.honeycomb.io/api/openapi-public.yaml",
                "base_url": "https://{region.api}",
                "accepts": [
                    {
                        "credential": "configuration_key",
                        "send": {
                            "header": "X-Honeycomb-Team",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /1/auth",
                    "expect": {
                        "type": "configuration"
                    },
                    "account": "{team.slug}"
                },
                "actions": [
                    {
                        "name": "get_key_permissions",
                        "request": "GET /1/auth",
                        "summary": "Read the presented configuration key's grants, team, and environment metadata."
                    }
                ]
            },
            "mcp": {
                "url": "https://{region.mcp}/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.honeycomb.io/api/openapi-public.yaml",
                    "https://docs.honeycomb.io/api/introduction"
                ],
                "quote": "X-Honeycomb-Team"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.honeycomb.io/integrations/mcp/configuration-guide",
                    "https://mcp.honeycomb.io/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.eu1.honeycomb.io/.well-known/oauth-protected-resource/mcp",
                    "https://ui.honeycomb.io/.well-known/oauth-authorization-server",
                    "https://ui.eu1.honeycomb.io/.well-known/oauth-authorization-server"
                ],
                "quote": "https://mcp.eu1.honeycomb.io/mcp"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.honeycomb_owner_key",
                "detail": "Confirm the auth response using a configuration key in its regional API. Classic keys return blank environment names and slugs."
            },
            {
                "surface": "mcp",
                "needs": "mcp.honeycomb_owner_consent",
                "detail": "Confirm browser consent and the approved team for the selected region. Headless management keys have different permissions."
            }
        ]
    }
};
