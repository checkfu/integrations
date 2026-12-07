export default {
    "format": 1,
    "id": "logrocket",
    "name": "LogRocket",
    "reference": {
        "domain": "logrocket.com",
        "categories": [
            "analytics",
            "monitoring"
        ],
        "settings": [
            {
                "id": "organization_id",
                "label": "LogRocket organization ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]*$",
                "help": "Use the first segment of the App ID in Settings, then Project Settings."
            },
            {
                "id": "project_id",
                "label": "LogRocket project ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]*$",
                "help": "Use the second segment of the App ID in Settings, then Project Settings."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "LogRocket project API key",
                "permissions": "Use a key for the intended project with audit logging enabled. LogRocket documents Audit Log on the Professional plan and limits dashboard audit-log access and settings to admins. The named read can return an audit actor's email or system ID and a session ID.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Select the intended project in LogRocket and create a key under Settings, then API Keys."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.logrocket.com/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308",
                    "expect": {
                        "has_next": [
                            true,
                            false
                        ]
                    },
                    "response_fields": [
                        "logs.0.action",
                        "logs.0.created_date"
                    ]
                },
                "actions": [
                    {
                        "name": "read_audit_log_page",
                        "request": "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308",
                        "summary": "Read the first audit page using the documented limit of ten and initial cursor for the selected app route. Audit entries can include organization events and return actor information, descriptions, timestamps, and session IDs."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.logrocket.com/docs/audit-log-api.md",
                    "https://docs.logrocket.com/docs/security.md"
                ],
                "quote": "Authorization: token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.logrocket.com/docs/audit-logging.md",
                    "https://docs.logrocket.com/docs/audit-log-api.md",
                    "https://docs.logrocket.com/docs/data-export.md",
                    "https://docs.logrocket.com/docs/streaming-data-export.md"
                ],
                "quote": "Only admins can view it or turn it on or off."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.logrocket.com/docs/mcp.md",
                    "https://mcp.logrocket.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.logrocket.com/.well-known/oauth-authorization-server"
                ],
                "quote": "API keys are project-scoped"
            },
            "mcp_token": {
                "read": "2026-12-07",
                "from": [
                    "https://mcp.logrocket.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://mcp.logrocket.com/oauth/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.logrocket.com/docs/metrics-alerting.md",
                    "https://docs.logrocket.com/docs/issues-alerts-2026.md",
                    "https://docs.logrocket.com/docs/issues-digests.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.logrocket_owner_audit_receipt",
                "detail": "The SaaS audit route rejects an anonymous request with HTTP 403 and Missing request authorization. The response must include the documented pagination flag. The check reports details from the first audit record when present and has no credential owner identity. Owner-issued project key access, enabled audit logging, and other deployment types remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.logrocket_document_projection",
                "detail": "The vendor documents audit pagination and separate data-export endpoints. The named read requests only the first documented page and never retrieves session replays or exported files. The organization audit feed may contain entries with no project. The live page size and visibility rules are unverified. A first-party OpenAPI document for the audit route and a distinct metadata-only API key remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.logrocket_owner_project_tool_scope",
                "detail": "Anonymous initialization at https://mcp.logrocket.com/mcp returned 401 with matching protected-resource metadata. The issuer advertises S256, dynamic registration, and client ID metadata documents. The vendor also supports project keys as Authorization Bearer and URL scoping by project and toolsets. Unrestricted tools can return session recordings and HAR data, and the metrics toolset can return example sessions. A metadata-only owner authorization and tool result remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.logrocket_verified_alert_delivery",
                "detail": "The dashboard supports Timeseries alert, Issues Alert, and Issues Digest webhook destinations with example payloads. Issues Alerts and Digests require Pro or Enterprise. A published delivery signature, shared credential configuration, and registration API remain unverified."
            }
        ]
    }
};
