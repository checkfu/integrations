export default {
    "format": 1,
    "id": "pinecone",
    "name": "Pinecone",
    "reference": {
        "domain": "pinecone.io",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "index_name",
                "label": "Existing index name",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,43}[a-z0-9])?$"
            }
        ],
        "credentials": {
            "control_plane_key": {
                "type": "secret",
                "label": "Pinecone ControlPlaneViewer key",
                "permissions": "Read the project's control plane. These requests need no data-plane grant.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "Project API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/pinecone-io/pinecone-api/refs/heads/main/2026-07/db_control_2026-07.oas.yaml",
                "document_operations": [
                    "list_indexes"
                ],
                "base_url": "https://api.pinecone.io",
                "headers": {
                    "X-Pinecone-Api-Version": "2026-07"
                },
                "accepts": [
                    {
                        "credential": "control_plane_key",
                        "send": {
                            "header": "Api-Key",
                            "value": "{api_key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /indexes/{index_name}",
                    "response_fields": [
                        "name",
                        "host"
                    ]
                },
                "actions": [
                    {
                        "name": "describe_index",
                        "request": "GET /indexes/{index_name}",
                        "summary": "Read the existing index's host and configuration."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pinecone.io/admin/projects/projects-overview#control-plane-permissions"
                ],
                "quote": "Permissions to list and describe indexes, backups, collections, and assistants."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pinecone.io/reference/api/2026-07/control-plane/describe_index",
                    "https://docs.pinecone.io/reference/api/versioning",
                    "https://docs.pinecone.io/guides/indexes/target-an-index",
                    "https://raw.githubusercontent.com/pinecone-io/pinecone-api/refs/heads/main/2026-07/db_control_2026-07.oas.yaml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.pinecone.io/guides/agents/mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.discovered_index_host",
                "detail": "Data operations use the index host returned by DescribeIndex. Private endpoints require a separate configured address."
            },
            {
                "surface": "mcp",
                "needs": "mcp.local_process",
                "detail": "The official Database MCP server runs locally and supports indexes with integrated embedding."
            }
        ]
    }
};
