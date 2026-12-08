export default {
    "format": 1,
    "id": "crunchbase",
    "name": "Crunchbase",
    "reference": {
        "domain": "crunchbase.com",
        "categories": [
            "analytics",
            "sales"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Crunchbase REST API key",
                "permissions": "Use a current REST API package that allows organization lookups. The key's licensed fields determine which data you can read.",
                "fields": [
                    {
                        "id": "key",
                        "label": "REST API key",
                        "secret": true
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Crunchbase MCP",
                "discover": "https://mcp.crunchbase.com",
                "registration": "client_id_document",
                "permissions": "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.",
                "client": {
                    "setup": [
                        "Use a client with a published Client ID Metadata Document and complete the browser consent flow.",
                        "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://data.crunchbase.com/reference/getorganization",
                "base_url": "https://api.crunchbase.com/v4/data",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-cb-user-key",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /entities/organizations/crunchbase?field_ids=identifier",
                    "expect": {
                        "properties.identifier.permalink": "crunchbase"
                    }
                },
                "actions": [
                    {
                        "name": "get_organization_summary",
                        "request": "GET /entities/organizations/{entity_id}?field_ids=identifier,short_description,website_url",
                        "summary": "Read the identifier, description, and website of a single licensed organization record.",
                        "input": {
                            "entity_id": {
                                "type": "string",
                                "description": "Organization UUID or permalink."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.crunchbase.com",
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
                    "https://data.crunchbase.com/docs/api-essentials",
                    "https://data.crunchbase.com/docs/make-your-first-api-request",
                    "https://data.crunchbase.com/reference/getorganization",
                    "https://data.crunchbase.com/docs/basic-apis"
                ],
                "quote": "X-cb-user-key"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://data.crunchbase.com/docs/building-a-crunchbase-mcp-integration",
                    "https://data.crunchbase.com/docs/mcp-overview",
                    "https://data.crunchbase.com/docs/welcome-to-crunchbase-data",
                    "https://mcp.crunchbase.com/.well-known/oauth-authorization-server",
                    "https://mcp.crunchbase.com/.well-known/oauth-protected-resource",
                    "https://www.crunchbase.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Dynamic Client Registration (DCR) is not supported."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.crunchbase_owner_key",
                "detail": "Confirm organization lookup with a current REST key. Legacy Basic keys use a different base path and are not configured here."
            },
            {
                "surface": "mcp",
                "needs": "mcp.crunchbase_owner_consent",
                "detail": "Complete browser consent with a Crunchbase account and check one read and token refresh."
            }
        ]
    }
};
