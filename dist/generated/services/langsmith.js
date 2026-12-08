export default {
    "format": 1,
    "id": "langsmith",
    "name": "LangSmith",
    "reference": {
        "domain": "langchain.com",
        "categories": [
            "monitoring"
        ],
        "settings": [
            {
                "id": "region",
                "label": "LangSmith data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.smith.langchain.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "eu.api.smith.langchain.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "project_id",
                "label": "LangSmith project or experiment ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Use a tracing project or experiment UUID in the region and workspace that issued the API key."
            },
            {
                "id": "workspace_id",
                "label": "LangSmith workspace UUID",
                "placeholder": "00000000-0000-4000-8000-000000000001",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the ID of the workspace that owns the selected project or experiment."
            }
        ],
        "credentials": {
            "workspace_key": {
                "type": "secret",
                "label": "LangSmith workspace API key",
                "permissions": "Use a service key scoped to the workspace that owns the selected tracing project. Permission depends on the workspace and its key configuration.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Workspace API key",
                        "secret": true,
                        "help": "Generate the key in the selected workspace's region and keep the key with that regional API address."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/api/v2",
                "headers": {
                    "X-Tenant-Id": "{workspace_id}"
                },
                "accepts": [
                    {
                        "credential": "workspace_key",
                        "send": {
                            "header": "X-API-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /sessions/{project_id}?include_stats=false",
                    "response_fields": [
                        "id",
                        "tenant_id",
                        "type"
                    ]
                },
                "actions": [
                    {
                        "name": "get_tracing_project",
                        "request": "GET /sessions/{project_id}?include_stats=false",
                        "summary": "Read the selected project or experiment's workspace identifiers, description, and metadata. The request sets include_stats=false."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://api.smith.langchain.com/openapi.json",
                    "https://eu.api.smith.langchain.com/openapi.json"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.langchain.com/langsmith/create-account-api-key",
                    "https://docs.langchain.com/langsmith/administration-overview#service-keys",
                    "https://docs.langchain.com/langsmith/manage-organization-by-api",
                    "https://kb.langchain.com/articles/4711692847-managing-model-configurations-via-the-api"
                ],
                "quote": "Include your workspace API key as"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.langsmith_owner_project_key",
                "detail": "Verify a workspace-scoped key and UUID with a selected project in its own region. The complete upstream API also defines write operations."
            }
        ]
    }
};
