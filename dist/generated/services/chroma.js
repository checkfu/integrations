export default {
    "format": 1,
    "id": "chroma",
    "name": "Chroma",
    "reference": {
        "domain": "trychroma.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "tenant",
                "label": "Chroma Cloud tenant UUID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the tenant UUID from Chroma Cloud."
            }
        ],
        "credentials": {
            "database_key": {
                "type": "secret",
                "label": "Chroma Cloud database API key",
                "permissions": "The key's grants determine which databases it can see. The definition reads the cloud identity and one page of database names.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Chroma Cloud API key",
                        "secret": true
                    }
                ]
            },
            "package_search_key": {
                "type": "secret",
                "label": "Chroma Package Search API key",
                "permissions": "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Package Search API key",
                        "secret": true,
                        "help": "Sign in from Chroma's Package Search page, choose Get API Key, then use the key shown under Other."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.trychroma.com/reference/chroma-api/authentication/get-user-identity.md",
                "base_url": "https://api.trychroma.com/api/v2",
                "accepts": [
                    {
                        "credential": "database_key",
                        "send": {
                            "header": "X-Chroma-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /auth/identity",
                    "account": "{tenant}",
                    "response_fields": [
                        "user_id",
                        "tenant",
                        "databases"
                    ]
                },
                "actions": [
                    {
                        "name": "list_databases",
                        "request": "GET /tenants/{tenant}/databases?limit=10&offset=0",
                        "summary": "Read metadata for up to ten databases in the configured tenant. This does not read the database's records."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.trychroma.com/package-search/v1",
                "accepts": [
                    {
                        "credential": "package_search_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.trychroma.com/reference/chroma-api/authentication/get-user-identity.md",
                    "https://docs.trychroma.com/reference/chroma-api/database/list-databases.md"
                ],
                "quote": "Returns the current user's identity, tenant, and databases."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.trychroma.com/cloud/package-search/mcp.md"
                ],
                "quote": "https://mcp.trychroma.com/package-search/v1"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.chroma_cloud_owner_tenant_receipt",
                "detail": "The Cloud API reference records the credential header, identity response and scoped pagination. An owner key valid for the selected tenant remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.chroma_package_search_key_usage",
                "detail": "The vendor publishes an authenticated hosted Package Search MCP endpoint. Initialization and one read with a Package Search key remain pending."
            }
        ]
    }
};
