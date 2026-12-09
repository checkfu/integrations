export default {
    "format": 1,
    "id": "quo",
    "name": "Quo",
    "reference": {
        "domain": "quo.com",
        "categories": [
            "communications"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Quo workspace API key",
                "permissions": "A workspace owner or admin creates the key. Quo grants every API key full access to the workspace API. Use a dedicated key for this integration and keep it in host custody.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Workspace API key",
                        "secret": true,
                        "help": "In Quo, open Workspace Settings, select API, and generate a key with a name that identifies this integration."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.quo.com/docs/2026-03-30/organization/get-the-organization",
                "base_url": "https://api.quo.com",
                "headers": {
                    "Quo-Api-Version": "2026-03-30"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /organization",
                    "account": "{data.id}",
                    "response_fields": [
                        "data.id",
                        "data.createdAt",
                        "data.updatedAt"
                    ],
                    "expect": {
                        "data.subscriptionStatus": [
                            "active",
                            "expired"
                        ]
                    }
                },
                "actions": [
                    {
                        "name": "get_organization",
                        "request": "GET /organization",
                        "summary": "Read the connected workspace ID, name, subscription status, and creation and update timestamps.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-12-08",
                "from": [
                    "https://www.quo.com/blog/next-chapter/"
                ],
                "quote": "OpenPhone is now Quo"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.quo.com/docs/2026-03-30/authentication",
                    "https://www.quo.com/pricing",
                    "https://www.quo.com/api"
                ],
                "quote": "The key carries the same reach as an admin in your workspace."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.quo.com/docs/2026-03-30/organization/get-the-organization",
                    "https://cdn.quo.com/public-api/openphone-public-api-2026-03-30-prod.json"
                ],
                "quote": "The unique identifier of the organization."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://www.quo.com/docs/mcp/connect",
                    "https://www.quo.com/docs/mcp/overview",
                    "https://mcp.quo.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.quo.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Quo MCP uses the OAuth 2.1 Authorization Code flow with S256 PKCE."
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://www.quo.com/docs/2026-03-30/webhooks-signature-validation",
                    "https://www.quo.com/docs/2026-03-30/webhooks/create-a-new-webhook",
                    "https://www.quo.com/docs/2026-03-30/webhooks/delete-a-webhook-by-id"
                ],
                "quote": "Always verify using the raw request body, before parsing or transforming it."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.quo_workspace_owner_receipt",
                "detail": "Quo lists the API on all plans. The current organization read requires the raw Authorization key and the Quo-Api-Version header set to 2026-03-30. The anonymous request returned a JSON 401. A positive owner receipt remains pending. The full vendor OpenAPI includes contact, messaging, and other writes and is reference evidence only."
            },
            {
                "surface": "mcp",
                "needs": "mcp.quo_client_consent_and_tool_access",
                "detail": "The official Streamable HTTP endpoint is https://mcp.quo.com/mcp. Anonymous initialize returned 401 and directed discovery to its exact protected-resource metadata. Resource and issuer metadata agree on the issuer and advertise read and write scopes. The issuer advertises S256 and dynamic registration. Client registration, user consent, and granted tool access remain pending."
            },
            {
                "surface": "events",
                "needs": "events.quo_signed_fixture_and_registration",
                "detail": "Versioned deliveries use HMAC-SHA256 over delivery ID, timestamp, and raw body joined with periods. A webhook-signature header carries versioned base64 signatures. The webhook key uses the whsec_ prefix with a base64-encoded signing secret. Quo documents creation and deletion for versioned webhooks. A complete vendor-signed fixture and an owner-proven lifecycle with signing-key custody remain pending."
            }
        ]
    }
};
