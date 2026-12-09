export default {
    "format": 1,
    "id": "granola",
    "name": "Granola",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "granola.ai",
        "categories": [
            "documents",
            "productivity"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Granola API key",
                "permissions": "Use a Business or Enterprise key limited to the intended note scope. A workspace admin can limit a workspace key to a selected space where API access is enabled. A personal key follows its personal or public note scopes. Leave optional note deletion disabled.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a key in Granola under Settings, Connectors, and API keys or Workspace API keys. For the access check, select a scope with at least one visible folder. Granola's Notes by ID scope is intended for direct note lookups."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Granola webhook signing secret",
                "permissions": "Authenticates webhook deliveries and grants no API access.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing secret",
                        "secret": true,
                        "help": "Copy the signing secret, including the whsec_ prefix, when creating the webhook."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://public-api.granola.ai/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /folders?page_size=1",
                    "expect": {
                        "folders.0.object": "folder",
                        "hasMore": [
                            true,
                            false
                        ]
                    },
                    "response_fields": [
                        "folders.0.id"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_folder",
                        "request": "GET /folders?page_size=1",
                        "summary": "Read the first visible folder's ID, name, and hierarchy metadata without retrieving any notes or transcripts."
                    }
                ]
            },
            "events": {
                "by_hand": true,
                "deliveries_repeat": true,
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A Business or Enterprise workspace and the intended webhook note scope.",
                "setup": [
                    "In Granola, open Settings, then Connectors and Webhooks. Choose the notes and events to receive.",
                    "Paste the receiver URL: {events_url}",
                    "Copy the endpoint's signing secret when Granola displays it."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.event_id}",
                "occurred_at": {
                    "value": "{body.occurred_at}",
                    "unit": "iso"
                },
                "require_equal": [
                    [
                        "{header.webhook-id}",
                        "{body.event_id}"
                    ]
                ],
                "field_formats": {
                    "id": "opaque_id"
                },
                "examples": [
                    {
                        "name": "Granola note example signed with the documented Standard Webhooks library",
                        "source": "https://docs.granola.ai/webhooks.md",
                        "at": "2026-01-27T15:30:00.000Z",
                        "secret": "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=",
                        "headers": {
                            "webhook-id": "8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b",
                            "webhook-timestamp": "1769527800",
                            "webhook-signature": "v1,lRy/r5CMjI6xvaA1/h6HeGo9nuBX+Gy4FB0TV1BUw2g="
                        },
                        "body": "{\"event_id\":\"8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b\",\"event_type\":\"note.generated\",\"note_id\":\"not_1d3tmYTlCICgjy\",\"occurred_at\":\"2026-01-27T15:30:00Z\"}",
                        "expected": {
                            "proof": "signature",
                            "event": "note.generated",
                            "id": "8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b",
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "note.generated",
                        "summary": "A note's first AI summary is generated."
                    },
                    {
                        "type": "note.edited",
                        "summary": "A note's summary is edited or regenerated."
                    },
                    {
                        "type": "note.access_granted",
                        "summary": "A note is shared with the recipient or one of their folders."
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /webhook-endpoints",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "scope",
                            "label": "Granola note scope",
                            "pattern": "^(?:personal|public|workspace)$",
                            "help": "Enter personal or public for a personal API key, or workspace for a workspace key."
                        }
                    ],
                    "body": {
                        "url": "{events_url}",
                        "scopes": [
                            "{scope}"
                        ],
                        "events": "{types}"
                    },
                    "secret": {
                        "from_response": "{signing_secret}"
                    },
                    "id": "{id}",
                    "expect": {
                        "object": "webhook_endpoint",
                        "enabled": true
                    },
                    "unsubscribe": "DELETE /webhook-endpoints/{subscription_id}",
                    "response_example": {
                        "source": "https://docs.granola.ai/webhooks.md",
                        "request_url": "https://example.com/granola-webhooks",
                        "request_events": [
                            "note.generated"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://public-api.granola.ai/v1/webhook-endpoints",
                            "inputs": {
                                "scope": "workspace"
                            },
                            "body": {
                                "url": "https://example.com/granola-webhooks",
                                "scopes": [
                                    "workspace"
                                ],
                                "events": [
                                    "note.generated"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://public-api.granola.ai/v1/webhook-endpoints/whe_2mKr8fQxLp7Ta3"
                        },
                        "body": {
                            "id": "whe_2mKr8fQxLp7Ta3",
                            "object": "webhook_endpoint",
                            "enabled": true,
                            "signing_secret": "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc="
                        }
                    }
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.granola.ai/introduction.md",
                    "https://docs.granola.ai/help-center/sharing/integrations/granola-api.md"
                ],
                "quote": "Every endpoint lives under `https://public-api.granola.ai/v1` and authenticates with an API key passed as a Bearer token."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.granola.ai/api-reference/list-folders.md",
                    "https://docs.granola.ai/api-reference/openapi.json"
                ],
                "quote": "Lists the folders the API key can read, ordered by name."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.granola.ai/help-center/sharing/integrations/mcp.md",
                    "https://mcp.granola.ai/.well-known/oauth-protected-resource",
                    "https://mcp-auth.granola.ai/.well-known/oauth-authorization-server"
                ],
                "quote": "Each connection signs in as an individual Granola user."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.granola.ai/webhooks.md",
                    "https://docs.granola.ai/api-reference/create-webhook-endpoint.md",
                    "https://docs.granola.ai/api-reference/delete-webhook-endpoint.md"
                ],
                "quote": "The signature is an HMAC-SHA256 of `{webhook-id}.{webhook-timestamp}.{body}`, keyed with your signing secret (base64-decoded, after the `whsec_` prefix)."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.granola_owner_credential_check",
                "detail": "The anonymous folder request returns 401 MISSING_API_KEY. The positive check requires at least one visible folder and yields no user or workspace identity. Empty or restricted scopes may have no visible folder, and an owner-issued key remains untested."
            },
            {
                "surface": "api",
                "needs": "api.granola_document_projection",
                "detail": "Granola publishes OpenAPI 3.1 for the production API, including note and webhook writes. The named action exposes only the bounded folder metadata read."
            },
            {
                "surface": "mcp",
                "needs": "mcp.granola_authorized_tool_scope",
                "detail": "Anonymous Streamable HTTP initialization at https://mcp.granola.ai/mcp returns 401 with protected-resource metadata. Its issuer advertises dynamic client registration and S256. Browser OAuth follows the individual user's active workspace, with a separate Enterprise-managed authorization option. Paid access can include transcripts, note edits, and workspace changes. Enterprise admins can restrict note access and turn off write permissions. Real consent and an authorized read under those restrictions remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.granola_owner_registration_and_delivery",
                "detail": "The documented delivery example is tested offline with the Standard Webhooks reference signer. Registration selects one note scope and does not add a folder filter. Keys restricted to selected spaces can manage endpoints created with that exact key. Owner registration, delivery and removal remain unverified."
            }
        ]
    }
};
