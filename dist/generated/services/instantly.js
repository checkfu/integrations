export default {
    "format": 1,
    "id": "instantly",
    "name": "Instantly",
    "reference": {
        "domain": "instantly.ai",
        "categories": [
            "email",
            "sales"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Instantly API v2 key with Workspace read access",
                "permissions": "Use a v2 key limited to workspaces:read in the intended workspace. Instantly includes API access with paid Outbound and Bundle plans. Free trials lack API access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Instantly API v2 key",
                        "secret": true,
                        "help": "Open Settings, then Integrations, then API Keys. Create a v2 key with workspaces:read and copy it when displayed."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.instantly.ai",
                "url": "https://developer.instantly.ai/api-reference/workspace/get-workspace.md",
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
                    "request": "GET /api/v2/workspaces/current",
                    "account": "{id}",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_workspace",
                        "request": "GET /api/v2/workspaces/current",
                        "summary": "Read the current workspace's ID, name, owner ID, timestamps, plan IDs, branding, and workspace settings when present.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.instantly.ai/quickstart.md",
                    "https://developer.instantly.ai/getting-started/authorization.md",
                    "https://help.instantly.ai/en/articles/10432807-api-v2"
                ],
                "quote": "Authorization: Bearer YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.instantly.ai/api-reference/workspace/get-workspace.md",
                    "https://api.instantly.ai/openapi/api_v2.json",
                    "https://developer.instantly.ai/getting-started/rate-limit.md"
                ],
                "quote": "It will return the workspace based on the API key sent in the headers."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.instantly.ai/mcp/authentication.md",
                    "https://developer.instantly.ai/mcp/tools.md",
                    "https://mcp.instantly.ai/.well-known/oauth-protected-resource",
                    "https://api.instantly.ai/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api.instantly.ai/oauth/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.instantly.ai/en/articles/6261906-webhooks",
                    "https://developer.instantly.ai/guides/webhook-events.md",
                    "https://developer.instantly.ai/api-reference/webhook/create-webhook.md",
                    "https://developer.instantly.ai/api-reference/webhook/delete-webhook.md"
                ],
                "quote": "Add headers(optional)"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.instantly_owner_workspace_receipt",
                "detail": "Anonymous workspace read returned 401. The key determines the workspace and the successful response identifies it with id. The operation reads existing metadata and shares the workspace API rate limit. An owner-issued key and a successful receipt remain unverified. The full V2 specification includes email sending, lead enrollment, other mutations, and enrichment."
            },
            {
                "surface": "mcp",
                "needs": "mcp.instantly_workspace_consent_and_narrow_tool_grant",
                "detail": "The hosted OAuth URL https://mcp.instantly.ai returned 401 on anonymous initialization. Resource metadata matches that URL, and issuer https://api.instantly.ai advertises S256 and dynamic client registration. An Owner, Admin, or Editor can approve for a selected workspace. On /mcp, Instantly also documents API v2 keys in an Authorization header and a URL-path fallback. This server exposes the V2 API tool set, including workspace writes, email sending, and enrichment. Client registration, authorized tool discovery, and a workspace-metadata-only grant remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.instantly_vendor_delivery_proof",
                "detail": "Instantly documents JSON campaign callbacks on Hyper Growth or higher Outbound plans and Scale or higher Bundle plans. The API and dashboard allow user-configured HTTP headers. These headers do not authenticate the raw body. The payload can contain contact details and email or reply content. A vendor signature scheme, a signed fixture, and scoped registration and removal remain unverified."
            }
        ]
    }
};
