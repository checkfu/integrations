export default {
    "format": 1,
    "id": "gocardless",
    "name": "GoCardless",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "gocardless.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "environment",
                "label": "GoCardless environment",
                "default": "live",
                "choices": [
                    {
                        "value": "live",
                        "label": "Live",
                        "hosts": {
                            "api": "api.gocardless.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "sandbox",
                        "label": "Sandbox",
                        "hosts": {
                            "api": "api-sandbox.gocardless.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "event_id",
                "label": "GoCardless event ID",
                "placeholder": "EV123",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Select one existing event in this environment to check read access."
            }
        ],
        "credentials": {
            "token": {
                "type": "secret",
                "label": "GoCardless API access token",
                "permissions": "Use a read-only access token for the intended account and environment. The check reads one event visible to that token.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "Create a read-only access token in Developers in the intended dashboard."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "GoCardless webhook endpoint secret",
                "permissions": "Verifies only deliveries signed for the configured webhook endpoint.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook endpoint secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{environment.api}",
                "headers": {
                    "GoCardless-Version": "2015-07-06"
                },
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /events/{event_id}",
                    "response_fields": [
                        "events.id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_event",
                        "request": "GET /events/{event_id}",
                        "summary": "Read one event with its cause, resource links, and metadata. Event content depends on the underlying payment, mandate, refund, or customer activity."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "by_hand": true,
                "setup": [
                    "In Developers, open Webhooks and add the HTTPS endpoint: {events_url}",
                    "Open the endpoint and copy the endpoint secret."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Webhook-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.events",
                "event_type": "{event.resource_type}.{event.action}",
                "event_id": "{event.id}",
                "event_account": "{event.links.organisation}",
                "field_formats": {
                    "id": "opaque_id",
                    "account": "opaque_id"
                },
                "examples": [
                    {
                        "name": "Synthetic two-event batch based on the documented delivery",
                        "source": "https://docs.gocardless.com/docs/getting-started/stay-up-to-date-with-webhooks#build-a-webhook-handler",
                        "at": "2026-12-08T00:00:00Z",
                        "secret": "fixture-gocardless-signing-secret",
                        "headers": {
                            "Webhook-Signature": "25d59225e41ddd1b2292be82529c38fb6e37ad577e55097623d82539e9e06148"
                        },
                        "body": "{\"events\":[{\"id\":\"EV123\",\"created_at\":\"2014-08-04T12:00:00.000Z\",\"action\":\"cancelled\",\"resource_type\":\"mandates\",\"links\":{\"mandate\":\"MD123\",\"organisation\":\"OR123\"}},{\"id\":\"EV124\",\"created_at\":\"2014-08-04T12:01:00.000Z\",\"action\":\"failed\",\"resource_type\":\"payments\",\"links\":{\"payment\":\"PM123\"}}]}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null,
                            "events": [
                                {
                                    "event": "mandates.cancelled",
                                    "id": "EV123",
                                    "account": "OR123"
                                },
                                {
                                    "event": "payments.failed",
                                    "id": "EV124",
                                    "account": null
                                }
                            ]
                        }
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.gocardless.com/docs/api-reference",
                    "https://docs.gocardless.com/docs/api-reference/event",
                    "https://docs.gocardless.com/docs/getting-started/set-up"
                ],
                "quote": "GoCardless-Version: 2015-07-06"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.gocardless.com/docs/getting-started/stay-up-to-date-with-webhooks",
                    "https://docs.gocardless.com/docs/api-reference/webhooks"
                ],
                "quote": "Compute the signature yourself using the POST body and your webhook endpoint secret"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.gocardless_owner_event",
                "detail": "Verify a read-only token against one event in the token’s account and environment."
            },
            {
                "surface": "events",
                "needs": "events.gocardless_owner_batch",
                "detail": "Verify live batch delivery and deduplication by the documented event ID across repeat deliveries. A verified item can lack an organisation ID, so check which event families supply the routing key."
            }
        ]
    }
};
