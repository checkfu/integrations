export default {
    "format": 1,
    "id": "deepl",
    "name": "DeepL",
    "reference": {
        "domain": "deepl.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "DeepL API key",
                "permissions": "Usage and limits are reported for the account or key. A regular key also authorizes translation and other API operations allowed by its plan.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create or copy a regular API key under API Keys in your DeepL account."
                    }
                ]
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "DeepL account OAuth",
                "discover": "https://mcp.deepl.com/v1/mcp",
                "registration": "client_id_document",
                "permissions": "Signing in connects as the DeepL account user, with that user's individual permissions."
            }
        },
        "settings": [
            {
                "id": "endpoint",
                "label": "DeepL API endpoint",
                "help": "Use the standard endpoint for ordinary keys and the Free endpoint for keys ending in :fx. Regional endpoints require a participating plan and setup with DeepL.",
                "default": "pro",
                "choices": [
                    {
                        "value": "pro",
                        "label": "Standard API endpoint",
                        "hosts": {
                            "api": "api.deepl.com"
                        }
                    },
                    {
                        "value": "free",
                        "label": "Free API endpoint (:fx keys)",
                        "hosts": {
                            "api": "api-free.deepl.com"
                        }
                    },
                    {
                        "value": "united_states",
                        "label": "United States region",
                        "hosts": {
                            "api": "api-us.deepl.com"
                        }
                    },
                    {
                        "value": "japan",
                        "label": "Japan region",
                        "hosts": {
                            "api": "api-jp.deepl.com"
                        }
                    }
                ]
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.deepl.com/api-reference/usage-and-quota/check-usage-and-limits",
                "base_url": "https://{endpoint.api}",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "DeepL-Auth-Key {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/usage",
                    "response_fields": [
                        "character_count",
                        "character_limit"
                    ]
                },
                "actions": [
                    {
                        "name": "get_usage",
                        "request": "GET /v2/usage",
                        "summary": "Read character usage and subscription limits."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.deepl.com/v1/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "from": [
                    "https://developers.deepl.com/docs/getting-started/auth"
                ],
                "read": "2026-12-07",
                "quote": "DeepL-Auth-Key [yourAuthKey]"
            },
            "settings": {
                "from": [
                    "https://developers.deepl.com/docs/getting-started/auth",
                    "https://developers.deepl.com/docs/getting-started/regional-endpoints",
                    "https://support.deepl.com/hc/en-us/articles/360021200939-DeepL-API-plans",
                    "https://raw.githubusercontent.com/DeepL/deepl-go/main/client.go"
                ],
                "read": "2026-12-07"
            },
            "api": {
                "from": [
                    "https://developers.deepl.com/api-reference/usage-and-quota/check-usage-and-limits"
                ],
                "read": "2026-12-07"
            },
            "openapi": {
                "from": [
                    "https://raw.githubusercontent.com/DeepL/openapi/main/openapi.json"
                ],
                "read": "2026-12-07"
            },
            "mcp": {
                "from": [
                    "https://support.deepl.com/hc/en-us/articles/28876387688604-About-DeepL-AI-connectors",
                    "https://github.com/DeepL/deepl-mcp-server",
                    "https://www.deepl.com/en/pro-license_embedded"
                ],
                "read": "2026-12-07"
            },
            "mcp_registration": {
                "from": [
                    "https://mcp.deepl.com/.well-known/oauth-protected-resource",
                    "https://mcp.deepl.com/.well-known/oauth-authorization-server/"
                ],
                "read": "2026-12-07"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.full_document_operation_review",
                "detail": "The vendor's complete OpenAPI document includes translation, document upload, and key administration. The named action only reads character usage and limits."
            },
            {
                "surface": "mcp",
                "needs": "mcp.api_key_transport",
                "detail": "The advertised account MCP passed public resource and issuer discovery. Account consent and tool access need a DeepL user. The separate API-key-hosted and local MCP transports remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.vendor_documentation",
                "detail": "A documented signed HTTP event delivery and vendor fixture remain unverified."
            }
        ]
    }
};
