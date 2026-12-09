export default {
    "format": 1,
    "id": "nocodb",
    "name": "NocoDB",
    "reference": {
        "domain": "nocodb.com",
        "categories": [
            "databases"
        ],
        "settings": [
            {
                "id": "base_id",
                "label": "NocoDB base ID",
                "placeholder": "pfixture",
                "pattern": "^p_?[A-Za-z0-9]{1,63}$",
                "help": "Copy the base ID starting with p from the table URL."
            },
            {
                "id": "table_id",
                "label": "NocoDB table ID",
                "placeholder": "mfixture",
                "pattern": "^m[A-Za-z0-9]{1,63}$",
                "help": "Copy the table ID starting with m from the table URL."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "NocoDB API token",
                "permissions": "Use a token with records read access to the selected base.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API token",
                        "secret": true,
                        "help": "Create a token in Account Settings, then Tokens."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to NocoDB MCP",
                "discover": "https://app.nocodb.com/mcp",
                "registration": "dynamic",
                "permissions": "On the authorization screen, restrict access to the intended projects and select only the needed read tools."
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://nocodb.com/apis/v3/swagger-v3.json",
                "document_operations": [
                    "db_data_table_row_list"
                ],
                "base_url": "https://app.nocodb.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "xc-token",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1",
                    "response_fields": [
                        "records"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_record",
                        "request": "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1",
                        "summary": "Read up to one record from the selected NocoDB table."
                    }
                ]
            },
            "mcp": {
                "url": "https://app.nocodb.com/mcp",
                "registration": "dynamic",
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
                    "https://nocodb.com/docs/apis"
                ],
                "quote": "Send the token in the xc-token header."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://nocodb.com/docs/apis",
                    "https://nocodb.com/apis/v3/data",
                    "https://nocodb.com/apis/v3/swagger-v3.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://nocodb.com/docs/mcp",
                    "https://app.nocodb.com/.well-known/oauth-protected-resource/mcp",
                    "https://app.nocodb.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Sign in to NocoDB, choose the projects and tools, and click Authorize."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://nocodb.com/docs/product/tables/table-operations/webhook",
                    "https://nocodb.com/docs/product/tables/table-operations/webhook/create-webhook"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.custom_header_proof",
                "detail": "NocoDB v3 table webhooks can attach a configured header and send a user-defined body. The documented sample shows the event body without an authenticated delivery."
            },
            {
                "surface": "mcp",
                "needs": "mcp.nocodb_custom_endpoint",
                "detail": "Manual connections and Community Edition use an instance-specific address and separate MCP token."
            }
        ]
    }
};
