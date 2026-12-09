export default {
    "format": 1,
    "id": "trigger-dev",
    "name": "Trigger.dev",
    "reference": {
        "domain": "trigger.dev",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "environment_key": {
                "type": "secret",
                "label": "Trigger.dev environment key",
                "permissions": "Use an environment API key with permission to read its task runs.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Environment API key",
                        "secret": true
                    }
                ]
            },
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Trigger.dev",
                "permissions": "Reads or manages project resources with the signed-in user's access and organization policy.",
                "discover": "https://mcp.trigger.dev/mcp",
                "registration": "dynamic"
            },
            "personal_token": {
                "type": "secret",
                "label": "Trigger.dev personal access token",
                "permissions": "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://trigger.dev/docs/management/runs/list",
                "base_url": "https://api.trigger.dev",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "environment_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "environment_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.trigger.dev/api/v1/runs?page%5Bsize%5D=10"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "data": [],
                                    "pagination": {}
                                },
                                "account": null
                            },
                            "action": "list_recent_runs"
                        }
                    ],
                    "request": "GET /api/v1/runs?page[size]=10",
                    "response_fields": [
                        "data",
                        "pagination"
                    ]
                },
                "actions": [
                    {
                        "name": "list_recent_runs",
                        "request": "GET /api/v1/runs?page[size]=10",
                        "response_media_type": "application/json",
                        "summary": "Read the first page of up to ten recent runs in the selected environment."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.trigger.dev/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "personal_token",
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
                "read": "2026-12-08",
                "from": [
                    "https://trigger.dev/docs/management/runs/list.md",
                    "https://trigger.dev/docs/management/authentication.md"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://trigger.dev/docs/mcp-remote.md",
                    "https://mcp.trigger.dev/.well-known/oauth-protected-resource/mcp",
                    "https://cloud.trigger.dev/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.trigger_dev_owner_runs_receipt",
                "detail": "Verify a bounded runs response with a key issued for the intended environment."
            },
            {
                "surface": "mcp",
                "needs": "mcp.trigger_dev_owner_consent",
                "detail": "Confirm authorized OAuth consent and tool discovery in an owner-controlled project."
            }
        ]
    }
};
