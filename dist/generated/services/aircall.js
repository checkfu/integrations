export default {
    "format": 1,
    "id": "aircall",
    "name": "Aircall",
    "reference": {
        "domain": "aircall.io",
        "categories": [
            "communications",
            "customer-support"
        ],
        "credentials": {
            "internal_basic": {
                "type": "secret",
                "label": "Aircall internal API ID and token",
                "permissions": "Use an account API key for your own internal integration. The ping exposes only API availability, while the same key can reach other operations allowed for the Aircall account.",
                "fields": [
                    {
                        "id": "api_id",
                        "label": "API ID",
                        "secret": false
                    },
                    {
                        "id": "api_token",
                        "label": "API token",
                        "secret": true,
                        "help": "Ask an authorized user to generate an API key in the Aircall Dashboard under Integrations, then API keys."
                    }
                ]
            },
            "mcp_beta_oauth": {
                "type": "oauth_discovered",
                "label": "Sign in to Aircall MCP (beta)",
                "discover": "https://mcp.aircall.io/mcp",
                "registration": "client_id_document",
                "permissions": "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.aircall.io/api-references",
                "base_url": "https://api.aircall.io/v1",
                "accepts": [
                    {
                        "credential": "internal_basic",
                        "send": {
                            "basic": {
                                "username": "{api_id}",
                                "password": "{api_token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /ping",
                    "expect": {
                        "ping": "pong"
                    }
                },
                "actions": [
                    {
                        "name": "ping",
                        "request": "GET /ping",
                        "response_media_type": "application/json",
                        "summary": "Test the Aircall Public API connection. The ping receipt contains no company identifier, calls, contacts, messages, or user records."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.aircall.io/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_beta_oauth"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.aircall.io/docs/authentication",
                    "https://developers.aircall.io/api-references"
                ],
                "quote": "The `api_id` is the username and the `api_token` is the password"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.aircall.io/api-references"
                ],
                "quote": "\"ping\": \"pong\""
            },
            "external_apps": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.aircall.io/docs/public-vs-private-app",
                    "https://developer.aircall.io/docs/oauth"
                ],
                "quote": "To build one, you must first join the Aircall Technology Partner Program"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://support.aircall.io/en-gb/articles/39677926959517",
                    "https://mcp.aircall.io/.well-known/oauth-protected-resource/mcp",
                    "https://id.aircall.io/.well-known/oauth-authorization-server/auth/v2/authorization-server/mcp"
                ],
                "quote": "Authorization is account-wide"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.aircall.io/docs/setup-webhooks",
                    "https://developer.aircall.io/docs/capture-whatsapp-activity",
                    "https://developers.aircall.io/api-references#delete-a-webhook"
                ],
                "quote": "Each event payload carries a token field matching the webhook that produced it."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aircall_internal_key_receipt",
                "detail": "Ping returned HTTP 401 without authentication. Aircall documents a successful ping with Basic and bearer authentication. This preset uses the documented internal Basic API ID and token. A live owner-key receipt and vendor OpenAPI import remain unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.aircall_approved_external_app",
                "detail": "Public multi-customer API integrations use an approved Technology Partner app with an install URL, a redirect URL, and account-admin consent. A host OAuth exchange under those terms remains unverified. Aircall's MCP beta uses a separate issuer and client identity."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aircall_beta_owner_consent",
                "detail": "The beta endpoint returned HTTP 401 with resource metadata bound to the Aircall MCP address. Its issuer advertises Client ID Metadata Documents and S256. Beta enrollment, a host client identity, owner consent, and account-wide tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.aircall_transport_and_lifecycle",
                "detail": "Aircall documents dashboard setup and REST create, update, and delete. The create response returns a webhook UUID and shared token, which Aircall includes in each event body. The token provides sender authentication without a signature over the event fields. Omitted event selection subscribes to all events. An owner-authorized lifecycle and a qualified delivery fixture remain unverified."
            }
        ]
    }
};
