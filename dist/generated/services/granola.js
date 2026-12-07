export default {
    "format": 1,
    "id": "granola",
    "name": "Granola",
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
                "needs": "events.granola_signed_delivery_and_registration",
                "detail": "Granola signs note.access_granted, note.edited, and note.generated with Standard Webhooks and publishes the verifier and an example JSON body. The example has event_id and note_id with no workspace identifier. A matching signed delivery and timestamp policy remain to be qualified. The documented create route POST /v1/webhook-endpoints returns the signing_secret once, and DELETE /v1/webhook-endpoints/{webhook_endpoint_id} removes the endpoint. Keys restricted to selected spaces can manage endpoints created with that exact key. Live registration and removal remain unverified."
            }
        ]
    }
};
