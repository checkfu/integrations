export default {
    "format": 1,
    "id": "databricks",
    "name": "Databricks",
    "reference": {
        "domain": "databricks.com",
        "categories": [
            "analytics",
            "databases"
        ],
        "settings": [
            {
                "id": "workspace",
                "label": "Workspace host",
                "placeholder": "workspace.cloud.databricks.com",
                "pattern": "^(?:(?!accounts\\.)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.cloud\\.databricks\\.com|[0-9]+\\.[0-9]+\\.gcp\\.databricks\\.com|adb-[0-9]+\\.[0-9]+\\.azuredatabricks\\.net)$",
                "host": {
                    "suffixes": [
                        "cloud.databricks.com",
                        "gcp.databricks.com",
                        "azuredatabricks.net"
                    ]
                }
            }
        ],
        "credentials": {
            "workspace_token": {
                "type": "secret",
                "label": "Databricks workspace user access token",
                "permissions": "Use a short-lived token with workspace:read. Workspace object permissions still apply.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{workspace}",
                "accepts": [
                    {
                        "credential": "workspace_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/2.0/preview/scim/v2/Me?attributes=userName",
                    "account": "{userName}"
                },
                "actions": [
                    {
                        "name": "get_workspace_object_status",
                        "request": "GET /api/2.0/workspace/get-status?path={path}",
                        "summary": "Read the type and metadata of the workspace object at an absolute path."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.databricks.com/aws/en/workspace/workspace-details",
                    "https://docs.databricks.com/gcp/en/security/network/front-end/front-end-private-connect",
                    "https://learn.microsoft.com/en-us/azure/databricks/workspace/workspace-details"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.databricks.com/aws/en/dev-tools/auth/pat",
                    "https://docs.databricks.com/aws/en/dev-tools/auth/scope-modifiers"
                ],
                "quote": "Provide the new token from the response in the Authorization header of subsequent calls to Databricks REST APIs."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.databricks.com/api/scim/v1/me",
                    "https://docs.databricks.com/api/workspace-files/v1/get-status"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.databricks.com/aws/en/agents/mcp-tools/databricks-sql",
                    "https://developers.databricks.com/perspectives/what-is-the-best-mcp-server-for-giving-an-ai-coding-agent-access-to-a-data-and-ai-platform"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.databricks.com/aws/en/admin/workspace-settings/notification-destinations"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.workspace_configuration",
                "detail": "SQL MCP requires a feature-enabled workspace and resource grants. The separate public MCP endpoint only provides documentation."
            },
            {
                "surface": "events",
                "needs": "events.destination_auth",
                "detail": "An admin configures a notification destination with Basic or OAuth authentication, then associates that destination with a job."
            }
        ]
    }
};
