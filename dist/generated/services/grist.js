export default {
    "format": 1,
    "id": "grist",
    "name": "Grist",
    "reference": {
        "domain": "getgrist.com",
        "categories": [
            "databases",
            "productivity"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Hosted Grist site hostname",
                "default": "docs.getgrist.com",
                "help": "Use docs.getgrist.com for your personal site or the hosted hostname shown for your Grist team site.",
                "host": {
                    "suffixes": [
                        "getgrist.com",
                        "getgrist.eu"
                    ]
                }
            },
            {
                "id": "document_id",
                "label": "Grist document ID",
                "help": "Enter the ID of the document on the configured site."
            },
            {
                "id": "table_id",
                "label": "Grist table ID",
                "help": "Enter the table ID shown in Raw Data."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Grist API key",
                "permissions": "The API key has the permissions of its owning Grist user, including write access where the user can edit. The listed requests only read the user's profile and one row from the selected table.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "In your Grist Account settings, open Developer and create an API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}/api",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "refused": [
                    {
                        "status": 200,
                        "where": {
                            "anonymous": true
                        }
                    }
                ],
                "check": {
                    "request": "GET /profile/user",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "read_one_record",
                        "request": "GET /docs/{document_id}/tables/{table_id}/records?limit=1",
                        "summary": "Read at most one accessible record from the configured table."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://support.getgrist.com/rest-api/"
                ],
                "quote": "An API key is owned by a single user, and has the same permissions as that user."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://support.getgrist.com/api/",
                    "https://docs.getgrist.com/api/profile/user",
                    "https://support.getgrist.com/data-security/",
                    "https://raw.githubusercontent.com/gristlabs/grist-help/master/api/grist.yml",
                    "https://raw.githubusercontent.com/gristlabs/grist-core/main/app/server/lib/DocApiUtils.ts"
                ],
                "quote": "The Grist API accepts two credential types in the Authorization: Bearer header"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://support.getgrist.com/mcp/",
                    "https://support.getgrist.com/oauth-apps/",
                    "https://docs.getgrist.com/.well-known/oauth-protected-resource",
                    "https://login.getgrist.com/.well-known/oauth-authorization-server"
                ],
                "quote": "The OAuth token is scoped to the permissions you granted upon connection."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://support.getgrist.com/webhooks/",
                    "https://support.getgrist.com/api/",
                    "https://raw.githubusercontent.com/gristlabs/grist-core/main/app/server/lib/DocApiTriggers.ts"
                ],
                "quote": "Credentials to be supplied to the webhook endpoint in the Authorization HTTP header. Not all endpoints require credentials. This is a static string."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.grist_openapi_import",
                "detail": "Grist publishes OpenAPI as YAML with external schema references. The current importer requires JSON and refuses external references. The catalog uses explicit requests."
            },
            {
                "surface": "settings",
                "needs": "settings.grist_self_hosted",
                "detail": "This definition accepts Grist's hosted domains. Self-hosted instances use their own configured address."
            },
            {
                "surface": "mcp",
                "needs": "mcp.grist_resource_path",
                "detail": "The hosted endpoint at https://docs.getgrist.com/api/mcp answered a public initialize request with an OAuth challenge. The advertised resource is https://docs.getgrist.com, which differs from the exact endpoint required by catalog admission. MCP OAuth uses consented scopes including doc:read, doc:write, and user.profile:read."
            },
            {
                "surface": "events",
                "needs": "events.grist_static_authorization",
                "detail": "Document owners can create webhooks with POST /api/docs/{docId}/webhooks and remove them with DELETE /api/docs/{docId}/webhooks/{webhookId}. Deliveries batch added or updated rows as JSON and can send a static Authorization value. The published examples lack a body signature and signed delivery fixture."
            }
        ]
    }
};
