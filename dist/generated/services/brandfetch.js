export default {
    "format": 1,
    "id": "brandfetch",
    "name": "Brandfetch",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "brandfetch.com",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "brand_domain",
                "label": "Brand domain",
                "placeholder": "brandfetch.com",
                "pattern": "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Brandfetch API key",
                "permissions": "The key identifies its Brandfetch organization and can use the Brand API and shared credit quota. The viewer check and brandfetch.com lookup are free.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the secret API key from Keys and MCP in the Brandfetch developer dashboard."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Brandfetch",
                "discover": "https://mcp.brandfetch.io/mcp",
                "registration": "dynamic",
                "token_url": "https://developers.brandfetch.com/api/oauth/token",
                "permissions": "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.",
                "client": {
                    "setup": [
                        "Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.",
                        "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."
                    ]
                }
            },
            "signing_secret": {
                "type": "secret",
                "label": "Brandfetch webhook signing secret",
                "permissions": "This secret verifies deliveries for one webhook.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the webhook's secret field including its whsec_ prefix."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.brandfetch.com/reference/brand-api-domain.md",
                "base_url": "https://api.brandfetch.io/v2",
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
                    "request": "GET /viewer",
                    "expect": {
                        "type": "api-key"
                    },
                    "account": "{organization.id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_indexed_brand",
                        "request": "GET /brands/domain/{brand_domain}?cachedOnly=true",
                        "summary": "Read the indexed profile for one configured domain. An unindexed domain returns 204."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.brandfetch.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A Brandfetch organization with an active paid subscription.",
                "setup": [
                    "Register this public HTTPS URL using the Brandfetch GraphQL createWebhook mutation: {events_url}",
                    "Select the event types and use the returned webhook URN to subscribe it to the brands you want to follow.",
                    "Brandfetch charges one credit when you add a brand and each calendar month while you keep the subscription, even if the webhook is disabled. Subscribing to brandfetch.com uses a subscription slot and costs no credits.",
                    "Copy the returned webhook secret including its whsec_ prefix.",
                    "Branch on the signed test field and skip business actions when it is true."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": 300
                },
                "deliveries_repeat": true,
                "event_id": "{header.webhook-id}",
                "event_type": "{body.type}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "occurred_at": {
                    "value": "{body.timestamp}",
                    "unit": "iso"
                },
                "examples": [
                    {
                        "name": "Brandfetch update shape signed with the documented Standard Webhooks SDK",
                        "source": "https://docs.brandfetch.com/delivery-methods/webhooks/overview.md#example-event-payload",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "whsec_Zml4dHVyZS1vbmx5LWJyYW5kZmV0Y2gtc2lnbmluZw==",
                        "headers": {
                            "webhook-id": "msg_brandfetch_fixture",
                            "webhook-delivery-id": "attempt_brandfetch_fixture",
                            "webhook-timestamp": "1796601600",
                            "webhook-signature": "v1,I/UVpqDIF/28FQkXjKusUhDCXxQkAilvcJ8eASz8HtE="
                        },
                        "body": "{\"data\":{\"object\":{\"domain\":\"brandfetch.com\"},\"urn\":\"urn:brandfetch:brand:fixture\"},\"delivery\":\"urn:brandfetch:organization:fixture:webhook:fixture:delivery:fixture\",\"timestamp\":\"2026-12-07T00:00:00Z\",\"type\":\"brand.updated\",\"webhook\":\"urn:brandfetch:organization:fixture:webhook:fixture\"}",
                        "expected": {
                            "proof": "signature",
                            "event": "brand.updated",
                            "id": "msg_brandfetch_fixture",
                            "account": null,
                            "claimed": {
                                "event": null,
                                "id": null
                            }
                        }
                    }
                ],
                "types": [
                    {
                        "type": "brand.claimed",
                        "summary": "The brand owner claims the brand."
                    },
                    {
                        "type": "brand.deleted",
                        "summary": "Brandfetch soft-deletes the brand."
                    },
                    {
                        "type": "brand.updated",
                        "summary": "Brand data changes."
                    },
                    {
                        "type": "brand.rebranded",
                        "summary": "The brand changes its visual identity or name."
                    },
                    {
                        "type": "brand.company.updated",
                        "summary": "The brand's company data changes."
                    },
                    {
                        "type": "brand.verified",
                        "summary": "Brandfetch's curation team reviews the brand."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "from": [
                    "https://docs.brandfetch.com/concepts/authentication.md"
                ],
                "read": "2026-12-07",
                "quote": "Authorization: Bearer {API_KEY}"
            },
            "identity": {
                "from": [
                    "https://docs.brandfetch.com/reference/viewer-api.md"
                ],
                "read": "2026-12-07",
                "quote": "Requests to this endpoint are free: they never consume API credits."
            },
            "brand_api": {
                "from": [
                    "https://docs.brandfetch.com/brand-api/overview.md",
                    "https://docs.brandfetch.com/reference/brand-api-domain.md"
                ],
                "read": "2026-12-07",
                "quote": "When `true`, the Brand API answers from its store alone."
            },
            "openapi": {
                "from": [
                    "https://docs.brandfetch.com/openapi.json"
                ],
                "read": "2026-12-07"
            },
            "mcp": {
                "from": [
                    "https://docs.brandfetch.com/mcp/overview.md",
                    "https://github.com/Brandfetch/brandfetch-mcp-server"
                ],
                "read": "2026-12-07"
            },
            "mcp_oauth": {
                "from": [
                    "https://brandfetch.com/auth.md",
                    "https://mcp.brandfetch.io/.well-known/oauth-protected-resource/mcp",
                    "https://developers.brandfetch.com/.well-known/oauth-authorization-server"
                ],
                "read": "2026-12-07",
                "quote": "Public clients only: no client secret is ever issued."
            },
            "mcp_token_endpoint": {
                "from": [
                    "https://brandfetch.com/auth.md"
                ],
                "read": "2026-12-07",
                "quote": "POST https://developers.brandfetch.com/api/oauth/token"
            },
            "webhook_signature": {
                "from": [
                    "https://docs.brandfetch.com/delivery-methods/webhooks/best-practices.md",
                    "https://github.com/standard-webhooks/standard-webhooks/tree/main/libraries/javascript"
                ],
                "read": "2026-12-07",
                "quote": "{webhook-id}.{webhook-timestamp}.{body}"
            },
            "webhook_algorithm": {
                "from": [
                    "https://docs.brandfetch.com/delivery-methods/webhooks/best-practices.md"
                ],
                "read": "2026-12-07",
                "quote": "Compute the HMAC-SHA256 of the signed content with that key, and base64-encode it."
            },
            "webhook_registration": {
                "from": [
                    "https://docs.brandfetch.com/delivery-methods/webhooks/overview.md",
                    "https://docs.brandfetch.com/delivery-methods/webhooks/setup.md",
                    "https://docs.brandfetch.com/delivery-methods/webhooks/event-types.md",
                    "https://docs.brandfetch.com/delivery-methods/graphql.md"
                ],
                "read": "2026-12-07",
                "quote": "A secret can’t be rotated."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.brandfetch_owner_validation",
                "detail": "The viewer endpoint refused an anonymous request. An organization owner can verify the API-key response and read a cached brand with its key. Brandfetch charges credits for ordinary indexed results outside its free test domain."
            },
            {
                "surface": "api",
                "needs": "api.brandfetch_openapi_selection",
                "detail": "The full OpenAPI document includes standing-access purchases and lookups that can index a new domain. The named action enforces cached-only lookup."
            },
            {
                "surface": "mcp",
                "needs": "mcp.brandfetch_owner_consent",
                "detail": "The hosted endpoint returned a Bearer challenge, path-exact resource metadata, the developers.brandfetch.com issuer, dynamic registration, and S256. Brandfetch documents an opaque access token without an explicit expiration or refresh token. Workspace consent, revocation, and scoped tools require an owner. The separately documented MCP bearer token also needs owner validation."
            },
            {
                "surface": "events",
                "needs": "events.brandfetch_graphql_registration",
                "detail": "The createWebhook, addWebhookSubscriptions, sendWebhookTestEvent, and deleteWebhook mutations use the separate graphql.brandfetch.io endpoint and return mutation success envelopes. Secret replacement requires deleting and recreating the webhook and its subscriptions. Real lifecycle operations and signed deliveries require an eligible owner."
            }
        ]
    }
};
