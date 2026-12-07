export default {
    "format": 1,
    "id": "affinity",
    "name": "Affinity",
    "reference": {
        "domain": "affinity.co",
        "categories": [
            "crm"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Affinity API key",
                "permissions": "Affinity applies the key owner's product sharing permissions. Use a key with access limited to the intended lists.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate an API key in Affinity under Settings, Manage Apps. Your administrator controls the permission to generate API keys."
                    }
                ]
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "Affinity account OAuth",
                "discover": "https://mcp.affinity.co/mcp",
                "registration": "client_id_document",
                "permissions": "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.",
                "client": {
                    "setup": [
                        "Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).",
                        "For read-only use, decline write access on the Affinity consent screen."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.affinity.co/api-reference/2026-09-17/lists/get-metadata-on-a-single-list.md",
                "base_url": "https://api.affinity.co/v2",
                "headers": {
                    "X-Affinity-Api-Version": "2026-09-17"
                },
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
                    "request": "GET /auth/whoami",
                    "account": "{tenant.id}",
                    "response_fields": [
                        "user.id"
                    ],
                    "expect": {
                        "grant.type": "api-key"
                    }
                },
                "actions": [
                    {
                        "name": "get_list_metadata",
                        "request": "GET /lists/{list_id}",
                        "summary": "Read configuration and metadata for one list by numeric ID.",
                        "input": {
                            "list_id": {
                                "type": "integer",
                                "description": "Numeric ID of a list shared with the API key owner.",
                                "required": true
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.affinity.co/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "from": [
                    "https://developer.affinity.co/pages/external-api-v2/authentication.md"
                ],
                "read": "2026-12-07",
                "quote": "Provide your API key as your bearer authentication token to start making calls to Affinity API v2."
            },
            "permissions": {
                "from": [
                    "https://developer.affinity.co/pages/external-api-v2/permissions.md"
                ],
                "read": "2026-12-07",
                "quote": "The Affinity API respects sharing permissions that are set in-product."
            },
            "api": {
                "from": [
                    "https://developer.affinity.co/api-reference/2026-09-17/auth/get-current-user.md",
                    "https://developer.affinity.co/api-reference/2026-09-17/lists/get-metadata-on-a-single-list.md"
                ],
                "read": "2026-12-07"
            },
            "api_version": {
                "from": [
                    "https://developer.affinity.co/pages/external-api-v2/versioning.md"
                ],
                "read": "2026-12-07",
                "quote": "X-Affinity-Api-Version: 2026-09-17"
            },
            "openapi": {
                "from": [
                    "https://developer.affinity.co/api-reference/openapi.json"
                ],
                "read": "2026-12-07"
            },
            "mcp": {
                "from": [
                    "https://developer.affinity.co/pages/mcp/authentication.md",
                    "https://developer.affinity.co/pages/mcp/other-clients.md"
                ],
                "read": "2026-12-07"
            },
            "mcp_registration": {
                "from": [
                    "https://developer.affinity.co/pages/external-api-v2/oauth-apps.md",
                    "https://mcp.affinity.co/.well-known/oauth-protected-resource/mcp",
                    "https://login.affinity.co/.well-known/oauth-authorization-server"
                ],
                "read": "2026-12-07",
                "quote": "Read-only access through the MCP server."
            },
            "events": {
                "from": [
                    "https://developer.affinity.co/api-reference/2026-09-17/webhooks/create-a-webhook.md",
                    "https://developer.affinity.co/api-reference/2026-09-17/webhooks/update-a-webhook.md",
                    "https://developer.affinity.co/api-reference/2026-09-17/webhooks/delete-a-webhook.md",
                    "https://api-docs.affinity.co/#webhooks"
                ],
                "read": "2026-12-07",
                "quote": "The URL is validated with a test delivery before the webhook is created."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.affinity_owner_validation",
                "detail": "A tenant owner can validate the key against their organization and read metadata for a list shared with that user."
            },
            {
                "surface": "api",
                "needs": "api.affinity_openapi_full_document",
                "detail": "The first-party OpenAPI document includes mutations and is too large for the tested importer. Both selected GET operations passed a bounded import."
            },
            {
                "surface": "mcp",
                "needs": "mcp.affinity_owner_consent",
                "detail": "Public OAuth discovery matched the hosted endpoint and advertised client metadata support. An authorized user in the organization must add the client's metadata URL before sign-in. Tenant consent, scopes and a tool call remain to be qualified. The server advertises both read and write scopes, and the catalog has no default scope override."
            },
            {
                "surface": "mcp",
                "needs": "mcp.affinity_api_key_transport",
                "detail": "Affinity documents a separate bearer API key option on the same hosted endpoint. This definition exposes the publicly qualified OAuth flow only. The key flow needs an eligible owner to verify tool access."
            },
            {
                "surface": "events",
                "needs": "events.affinity_signed_delivery_and_lifecycle",
                "detail": "API V2 beta uses POST /v2/webhooks for creation and test delivery, POST /v2/webhooks/{webhookId} for updates, and DELETE /v2/webhooks/{webhookId} for removal by the creator or a user with the relevant permission. API V1 has a separate subscription lifecycle. Signed delivery, a vendor verification fixture, and owner registration remain unverified."
            }
        ]
    }
};
