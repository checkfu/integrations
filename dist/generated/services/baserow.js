export default {
    "format": 1,
    "id": "baserow",
    "name": "Baserow",
    "reference": {
        "domain": "baserow.io",
        "categories": [
            "databases"
        ],
        "settings": [
            {
                "id": "table_id",
                "label": "Baserow table ID",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,18}$",
                "help": "Enter the table ID shown in the table URL or API documentation."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Baserow database token",
                "permissions": "Grant read access to the selected table and leave create, update, and delete disabled.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Database token",
                        "secret": true,
                        "help": "Create a database token in Baserow settings and give it read access to the selected table."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Baserow MCP",
                "discover": "https://api.baserow.io/mcp",
                "registration": "client_id_document",
                "permissions": "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default."
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://api.baserow.io/api/schema.json",
                "document_operations": [
                    "list_database_table_rows"
                ],
                "base_url": "https://api.baserow.io",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/database/rows/table/{table_id}/?size=1",
                    "response_fields": [
                        "results"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_row",
                        "request": "GET /api/database/rows/table/{table_id}/?size=1&user_field_names=true",
                        "summary": "Read up to one row from the selected table using the table's field names."
                    }
                ]
            },
            "mcp": {
                "url": "https://api.baserow.io/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://baserow.io/user-docs/database-api",
                    "https://baserow.io/user-docs/personal-api-tokens",
                    "https://baserow.io/user-docs/database-and-table-id"
                ],
                "quote": "Authorization: Token YOUR_DATABASE_TOKEN"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://baserow.io/user-docs/database-api",
                    "https://api.baserow.io/api/schema.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://baserow.io/user-docs/mcp-server",
                    "https://api.baserow.io/.well-known/oauth-protected-resource/mcp",
                    "https://api.baserow.io/.well-known/oauth-authorization-server"
                ],
                "quote": "Only read tools are selected by default."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://baserow.io/user-docs/webhooks"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.custom_header_proof",
                "detail": "Table webhooks can send a user-configured header. The guide supplies no Baserow-signed delivery example."
            },
            {
                "surface": "mcp",
                "needs": "mcp.baserow_custom_endpoint",
                "detail": "Workspace-configured MCP endpoints can carry credentials in their URL and require separate handling."
            }
        ]
    }
};
