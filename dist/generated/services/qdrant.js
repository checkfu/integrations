export default {
    "format": 1,
    "id": "qdrant",
    "name": "Qdrant",
    "reference": {
        "domain": "qdrant.tech",
        "categories": [
            "databases"
        ],
        "settings": [
            {
                "id": "cluster_host",
                "label": "Qdrant Managed Cloud cluster host",
                "placeholder": "example.us-east-1.aws.cloud.qdrant.io",
                "pattern": "^[a-z0-9-]+\\.[a-z0-9-]+\\.[a-z0-9-]+\\.cloud\\.qdrant\\.io$",
                "host": {
                    "suffixes": [
                        "cloud.qdrant.io"
                    ]
                }
            },
            {
                "id": "collection_name",
                "label": "Existing collection name"
            }
        ],
        "credentials": {
            "database_key": {
                "type": "secret",
                "label": "Qdrant Cloud database read-only key",
                "permissions": "Use a granular database API key with read-only access to the configured collection on this cluster.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "Database API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/qdrant/qdrant/v1.20.3/docs/redoc/master/openapi.json",
                "document_operations": [
                    "collection_exists"
                ],
                "base_url": "https://{cluster_host}",
                "accepts": [
                    {
                        "credential": "database_key",
                        "send": {
                            "header": "api-key",
                            "value": "{api_key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /collections/{collection_name}/exists",
                    "expect": {
                        "status": "ok",
                        "result.exists": true
                    }
                },
                "actions": [
                    {
                        "name": "get_collection",
                        "request": "GET /collections/{collection_name}",
                        "summary": "Read configuration and health of the selected collection."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://qdrant.tech/documentation/deploy-and-scale/access-control/",
                    "https://qdrant.tech/documentation/cloud/authentication/"
                ],
                "quote": "Each key is scoped to the single cluster it was created in."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://qdrant.tech/documentation/cloud/cluster-access/",
                    "https://api.qdrant.tech/api-reference/collections/collection-exists",
                    "https://api.qdrant.tech/api-reference/collections/get-collection",
                    "https://raw.githubusercontent.com/qdrant/qdrant/v1.20.3/docs/redoc/master/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://api.cloud.qdrant.io/.well-known/oauth-protected-resource/mcp"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.cloud_control_plane",
                "detail": "The hosted Cloud management MCP uses separate OAuth credentials and is not the data-plane endpoint for the database key."
            }
        ]
    }
};
