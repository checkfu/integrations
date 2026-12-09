export default {
    "format": 1,
    "id": "snowflake",
    "name": "Snowflake",
    "reference": {
        "domain": "snowflake.com",
        "categories": [
            "databases",
            "analytics"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Public Snowflake account hostname",
                "placeholder": "example-account.snowflakecomputing.com",
                "host": {
                    "suffixes": [
                        "snowflakecomputing.com"
                    ]
                }
            }
        ],
        "credentials": {
            "pat": {
                "type": "secret",
                "label": "Snowflake programmatic access token",
                "permissions": "Use a role-restricted token and the Snowflake network policy for its intended client. The action lists database metadata visible to that role.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Programmatic access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "pat",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "refused": [
                    {
                        "status": 202
                    }
                ],
                "check": {
                    "request": "GET /api/v2/databases?showLimit=1",
                    "response_type": "array",
                    "examples": [
                        {
                            "credential": "pat",
                            "settings": {
                                "host": "example-account.snowflakecomputing.com"
                            },
                            "credential_values": {
                                "token": "fixture-programmatic-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://example-account.snowflakecomputing.com/api/v2/databases?showLimit=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-programmatic-access-token"
                            },
                            "response": {
                                "body": [],
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "status": "accepted"
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "host",
                                    "value": "unrelated.example.com"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_databases",
                        "request": "GET /api/v2/databases?showLimit=1",
                        "summary": "List at most one database visible to the active role."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.snowflake.com/en/developer-guide/snowflake-rest-api/authentication",
                    "https://docs.snowflake.com/en/user-guide/programmatic-access-tokens",
                    "https://docs.snowflake.com/en/user-guide/organizations-connect"
                ],
                "quote": "Authorization: Bearer token_secret"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.snowflake.com/en/developer-guide/snowflake-rest-api/reference/database",
                    "https://raw.githubusercontent.com/snowflakedb/snowflake-rest-api-specs/main/specifications/database.yaml",
                    "https://raw.githubusercontent.com/snowflakedb/snowflake-rest-api-specs/main/specifications/common.yaml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.account_verification",
                "detail": "The credential check confirms access to a bounded database list on the chosen account host. Confirm the active role and access to a specific database separately."
            },
            {
                "surface": "mcp",
                "needs": "mcp.account_provisioning",
                "detail": "The remote MCP server must be provisioned and permissioned in the account."
            }
        ]
    }
};
