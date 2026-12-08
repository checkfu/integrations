export default {
    "format": 1,
    "id": "hightouch",
    "name": "Hightouch",
    "reference": {
        "domain": "hightouch.com",
        "categories": [
            "analytics",
            "marketing"
        ],
        "settings": [
            {
                "id": "sync_id",
                "label": "Sync ID",
                "pattern": "^[1-9][0-9]{0,14}$",
                "placeholder": "12345",
                "help": "Enter the numeric ID of a sync in the API key’s workspace."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Hightouch workspace API key",
                "permissions": "A workspace administrator creates the key. Scope it to a group with read access to the selected syncs.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.hightouch.com/api/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /syncs/{sync_id}",
                    "response_fields": [
                        "id",
                        "workspaceId"
                    ]
                },
                "actions": [
                    {
                        "name": "get_sync",
                        "request": "GET /syncs/{sync_id}",
                        "summary": "Read the selected sync’s schedule, mapping configuration, creator and last editor metadata, and status."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.hightouch.com/api-reference",
                    "https://docs.hightouch.com/api-reference/syncs/get-sync"
                ],
                "quote": "The id of the workspace that the sync belongs to"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.hightouch.com/developer-tools/api-guide"
                ],
                "quote": "Every API key belongs to one workspace."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.hightouch.com/ai-integrations/mcp",
                    "https://docs.hightouch.com/ai-integrations/docs-mcp",
                    "https://hightouch.com/blog/headless-hightouch"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.hightouch_owner_sync",
                "detail": "Verify one sync with a key limited to its workspace’s viewer group."
            },
            {
                "surface": "mcp",
                "needs": "mcp.hightouch_workspace_access",
                "detail": "The vendor enables the workspace MCP service through its account team. Verify its address and sign-in once a workspace is enabled. The public documentation server has different tools."
            }
        ]
    }
};
