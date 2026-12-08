export default {
    "format": 1,
    "id": "canny",
    "name": "Canny",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "canny.io",
        "categories": [
            "customer-support"
        ],
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Canny",
                "discover": "https://api.canny.io/api/mcp/v1",
                "registration": "dynamic",
                "permissions": "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.",
                "client": {
                    "setup": [
                        "Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.",
                        "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."
                    ]
                }
            },
            "signing_secret": {
                "type": "secret",
                "label": "Canny webhook signing secret",
                "permissions": "Verifies Canny deliveries. The REST API uses a separate API key.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true
                    }
                ]
            },
            "api_key": {
                "type": "secret",
                "label": "Canny company API key",
                "permissions": "Accesses the company data and write operations available to the company API key.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://api.canny.io/api/mcp/v1",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Access to the company API settings and a webhook signing secret from those settings.",
                "setup": [
                    "In Canny, open Settings, then API. Add this webhook URL: {events_url}",
                    "Copy the signing secret displayed on that page."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "event_type": "{body.type}",
                "event_id": "{header.webhook-id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "occurred_at": {
                    "value": "{body.created}",
                    "unit": "iso"
                },
                "examples": [
                    {
                        "name": "Feedback post creation signed with Standard Webhooks",
                        "source": "https://developers.canny.io/api-reference#webhook-signatures",
                        "at": "2026-12-08T03:00:00Z",
                        "secret": "whsec_JSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSU=",
                        "headers": {
                            "webhook-id": "canny_fixture_delivery",
                            "webhook-timestamp": "1796698800",
                            "webhook-signature": "v1,G0DL5BhYEky4z3Un0Rrmf70Mk+miJcG3AE2jG12lIqA="
                        },
                        "body": "{\"created\":\"2026-12-08T03:00:00Z\",\"object\":{\"id\":\"fixture-post\",\"title\":\"Example feedback\"},\"objectType\":\"post\",\"type\":\"post.created\"}",
                        "expected": {
                            "proof": "signature",
                            "event": "post.created",
                            "id": "canny_fixture_delivery",
                            "account": null
                        }
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.canny.io/api-reference",
                    "https://help.canny.io/en/articles/4195400-the-canny-api"
                ],
                "quote": "including your secret API key"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.canny.io/api-reference#webhook-signatures"
                ],
                "quote": "Pass it the raw request body exactly as received"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://help.canny.io/en/articles/13063190-canny-mcp-server"
                ],
                "quote": "The MCP Server supports dynamic client registration"
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "oauth.canny_owner_consent",
                "detail": "Public discovery advertises dynamic registration and S256. Verify consent and tool access with the intended Canny workspace."
            },
            {
                "surface": "api",
                "needs": "api.body_credential",
                "detail": "Canny puts the apiKey in the POST body. The existing outbound credential planner needs body-field custody before enabling API requests."
            },
            {
                "surface": "events",
                "needs": "events.canny_company_admission",
                "detail": "Verify the company scope of the signing secret and live delivery and rotation with an owner. The legacy nonce-only proof leaves the payload unsigned."
            }
        ]
    }
};
