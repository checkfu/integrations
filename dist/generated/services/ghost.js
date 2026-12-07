export default {
    "format": 1,
    "id": "ghost",
    "name": "Ghost",
    "reference": {
        "domain": "ghost.org",
        "categories": [
            "cms",
            "website-builder"
        ],
        "credentials": {
            "content_key": {
                "type": "secret",
                "label": "Ghost Content API key",
                "permissions": "Reads published content. Ghost treats the key as public for public sites; private-mode sites should protect it.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Content API key",
                        "secret": true,
                        "help": "Copy the Content API key and API URL from a custom integration in Ghost Admin."
                    }
                ]
            },
            "admin_key": {
                "type": "secret",
                "label": "Ghost Admin API signing key",
                "permissions": "Access depends on the integration or staff role that owns the key.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Admin API key",
                        "secret": true,
                        "help": "Copy the Admin API key from the integration settings. It is used to sign short-lived API tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.ghost.org/content-api"
            }
        },
        "sources": {
            "content_authentication": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ghost.org/content-api",
                    "https://ghost.org/integrations/custom-integrations"
                ],
                "quote": "Content API keys are provided via a query parameter in the URL."
            },
            "admin_authentication": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ghost.org/admin-api"
                ],
                "quote": "Max 5 minutes after 'now'"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.ghost.org/webhooks",
                    "https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/core/server/api/endpoints/webhooks.js",
                    "https://raw.githubusercontent.com/TryGhost/Ghost/main/ghost/core/server/services/webhooks/webhook-trigger.js"
                ],
                "quote": "createHmac('sha256', secret).update"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://ghost.org/integrations/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ghost_key_transport",
                "detail": "The Content API accepts a query key at the publication's admin domain. The Admin API uses an HS256 token signed with the Admin API key and valid for at most five minutes. The named API transport remains unqualified."
            },
            {
                "surface": "events",
                "needs": "events.ghost_body_timestamp_suffix",
                "detail": "Ghost's webhook sender signs the body followed by a timestamp and puts both the hexadecimal HMAC and timestamp in X-Ghost-Signature. A vendor signed fixture and support for that signing order remain pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.ghost_first_party_endpoint",
                "detail": "A documented first-party hosted MCP endpoint for the Ghost Admin API remains unverified."
            }
        ]
    }
};
