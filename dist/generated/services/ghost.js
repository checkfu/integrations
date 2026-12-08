export default {
    "format": 1,
    "id": "ghost",
    "name": "Ghost",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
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
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Ghost webhook secret",
                "permissions": "Authenticates the webhook sender and grants no Ghost API permissions.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "Enter the nonempty secret configured for this webhook in the Ghost custom integration."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.ghost.org/content-api"
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Access to the publication's custom integration and its webhook secret.",
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Ghost-Signature",
                    "header_format": "sha256={signature},t={timestamp}",
                    "signed_content": "{body}{timestamp}",
                    "timestamp": {
                        "unit": "ms",
                        "tolerance_seconds": "host"
                    }
                },
                "event_type": "{body.event}",
                "deliveries_repeat": true,
                "examples": [
                    {
                        "name": "Ghost sender with a synthetic published post",
                        "source": "https://raw.githubusercontent.com/TryGhost/Ghost/c5c429f346e77f31488eae1b23bc3a07b9bf1a70/ghost/core/server/services/webhooks/webhook-trigger.js",
                        "at": "2026-12-07T00:00:00.000Z",
                        "secret": "fixture-ghost-secret",
                        "headers": {
                            "X-Ghost-Signature": "sha256=54df2c21be1f0a8e5803174636a60f23b5b78299b42858537d5df2da7bd626ab, t=1796601600000"
                        },
                        "body": "{\"event\":\"post.published\",\"post\":{\"current\":{\"id\":\"fixture-post\",\"title\":\"Sample café\"}}}",
                        "expected": {
                            "proof": "signature",
                            "event": "post.published",
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "post.published",
                        "summary": "A post is published."
                    }
                ]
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
                    "https://raw.githubusercontent.com/TryGhost/Ghost/c5c429f346e77f31488eae1b23bc3a07b9bf1a70/ghost/core/server/services/webhooks/webhook-trigger.js"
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
                "needs": "events.ghost_live_delivery_and_stable_id",
                "detail": "The fixture was captured from the pinned webhook sender. The webhook has a signed event name and timestamp, with the freshness tolerance supplied by the receiver. A stable delivery ID, hosted delivery receipt, and registration lifecycle remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.ghost_first_party_endpoint",
                "detail": "A documented first-party hosted MCP endpoint for the Ghost Admin API remains unverified."
            }
        ]
    }
};
