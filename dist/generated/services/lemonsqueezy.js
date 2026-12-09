export default {
    "format": 1,
    "id": "lemonsqueezy",
    "name": "Lemon Squeezy",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "lemonsqueezy.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.lemonsqueezy.com",
                "headers": {
                    "Accept": "application/vnd.api+json",
                    "Content-Type": "application/vnd.api+json"
                },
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
                    "request": "GET /v1/users/me",
                    "account": "{data.attributes.name}"
                },
                "actions": [
                    {
                        "name": "get_user",
                        "request": "GET /v1/users/me",
                        "summary": "Get the user the API key belongs to."
                    },
                    {
                        "name": "list_stores",
                        "request": "GET /v1/stores",
                        "summary": "List the stores of the account."
                    },
                    {
                        "name": "list_orders",
                        "request": "GET /v1/orders",
                        "summary": "List orders; optional filter[store_id], filter[user_email] and filter[order_number]."
                    },
                    {
                        "name": "list_subscriptions",
                        "request": "GET /v1/subscriptions",
                        "summary": "List subscriptions; optional filters store_id, order_id, order_item_id, product_id, variant_id, user_email and status, written filter[product_id] and so on."
                    },
                    {
                        "name": "list_webhooks",
                        "request": "GET /v1/webhooks",
                        "summary": "List webhooks; optional filter[store_id]."
                    },
                    {
                        "name": "create_webhook",
                        "request": "POST /v1/webhooks",
                        "summary": "Create a webhook from a JSON:API body of type webhooks with attributes url, events and secret (all required) and optional test_mode, and a store relationship.",
                        "input": {
                            "data": {
                                "type": "object",
                                "required": true,
                                "description": "The JSON:API resource object: type (webhooks), attributes (url, events and secret required; optional test_mode, true to create the webhook in test mode) and relationships (store, as data with type stores and the store id)."
                            }
                        }
                    },
                    {
                        "name": "delete_webhook",
                        "request": "DELETE /v1/webhooks/{id}",
                        "summary": "Delete a webhook; answers 204 No Content.",
                        "input": {}
                    }
                ]
            },
            "events": {
                "examples": [
                    {
                        "name": "Signed event name takes precedence over an unsigned header",
                        "source": "https://docs.lemonsqueezy.com/help/webhooks/signing-requests",
                        "at": "2026-12-09T00:00:00Z",
                        "secret": "fixture-lemon-squeezy",
                        "headers": {
                            "x-signature": "aad588e52604fb1302c9834574788ec8a8212f4f5a0a940887a4d7310e52a9ca",
                            "x-event-name": "order_refunded"
                        },
                        "body": "{\"meta\":{\"event_name\":\"order_created\"},\"data\":{\"type\":\"orders\",\"id\":\"1\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "order_created",
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In the Lemon Squeezy dashboard open Settings, then Webhooks, and add a webhook (or create one through the API).",
                    "Set the callback URL to {events_url}.",
                    "Choose a signing secret of 6 to 40 characters, paste the same value into the box below, and pick the events to send."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.meta.event_name}",
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /v1/webhooks",
                    "api_headers": [
                        "Accept",
                        "Content-Type"
                    ],
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "store_id",
                            "label": "Store ID",
                            "help": "The ID of the store the webhook belongs to, as listed by GET /v1/stores."
                        }
                    ],
                    "body": {
                        "data": {
                            "type": "webhooks",
                            "attributes": {
                                "url": "{events_url}",
                                "events": "{types}",
                                "secret": "{secret}"
                            },
                            "relationships": {
                                "store": {
                                    "data": {
                                        "type": "stores",
                                        "id": "{store_id}"
                                    }
                                }
                            }
                        }
                    },
                    "secret": {
                        "generate": {
                            "max_length": 40
                        }
                    },
                    "id": "{data.id}",
                    "unsubscribe": "DELETE /v1/webhooks/{subscription_id}",
                    "expect": {
                        "data.type": "webhooks"
                    },
                    "response_callback_url": "data.attributes.url",
                    "response_events": "data.attributes.events",
                    "response_example": {
                        "source": "https://docs.lemonsqueezy.com/api/webhooks/create-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "order_created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.lemonsqueezy.com/v1/webhooks",
                            "inputs": {
                                "store_id": "1"
                            },
                            "secret": "fixture-signing-secret",
                            "headers": {
                                "Accept": "application/vnd.api+json",
                                "Content-Type": "application/vnd.api+json"
                            },
                            "body": {
                                "data": {
                                    "type": "webhooks",
                                    "attributes": {
                                        "url": "https://example.com/webhooks",
                                        "events": [
                                            "order_created"
                                        ],
                                        "secret": "fixture-signing-secret"
                                    },
                                    "relationships": {
                                        "store": {
                                            "data": {
                                                "type": "stores",
                                                "id": "1"
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.lemonsqueezy.com/v1/webhooks/1"
                        },
                        "body": {
                            "data": {
                                "id": "1",
                                "type": "webhooks",
                                "attributes": {
                                    "store_id": 1,
                                    "url": "https://example.com/webhooks",
                                    "events": [
                                        "order_created"
                                    ]
                                }
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "order_created",
                        "summary": "Occurs when a new order is successfully placed."
                    },
                    {
                        "type": "order_refunded",
                        "summary": "Occurs when a full or partial refund is made on an order."
                    },
                    {
                        "type": "customer_updated",
                        "summary": "Occurs when a customer's data is changed or updated."
                    },
                    {
                        "type": "subscription_created",
                        "summary": "Occurs when a new subscription is successfully created; an order_created event always accompanies it."
                    },
                    {
                        "type": "subscription_updated",
                        "summary": "Occurs when a subscription's data is changed or updated; it works as a catch-all for the latest subscription data."
                    },
                    {
                        "type": "subscription_cancelled",
                        "summary": "Occurs when a subscription is cancelled manually by the customer or store owner; it stays in a grace period until the next billing date and can be resumed before then."
                    },
                    {
                        "type": "subscription_resumed",
                        "summary": "Occurs when a subscription is resumed after being previously cancelled."
                    },
                    {
                        "type": "subscription_expired",
                        "summary": "Occurs when a subscription has ended after being previously cancelled, and when dunning ends for a past-due subscription."
                    },
                    {
                        "type": "subscription_paused",
                        "summary": "Occurs when a subscription's payment collection is paused."
                    },
                    {
                        "type": "subscription_unpaused",
                        "summary": "Occurs when a subscription's payment collection is resumed after being previously paused."
                    },
                    {
                        "type": "subscription_payment_success",
                        "summary": "Occurs when a subscription payment is successful."
                    },
                    {
                        "type": "subscription_payment_failed",
                        "summary": "Occurs when a subscription renewal payment fails."
                    },
                    {
                        "type": "subscription_payment_recovered",
                        "summary": "Occurs when a subscription has a successful payment after a failed payment; a subscription_payment_success event always accompanies it."
                    },
                    {
                        "type": "subscription_payment_refunded",
                        "summary": "Occurs when a subscription payment is refunded."
                    },
                    {
                        "type": "license_key_created",
                        "summary": "Occurs when a license key is created from a new order; an order_created event always accompanies it."
                    },
                    {
                        "type": "license_key_updated",
                        "summary": "Occurs when a license key is updated."
                    },
                    {
                        "type": "affiliate_activated",
                        "summary": "Occurs when an affiliate is activated."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Lemon Squeezy API key",
                "permissions": "Reads and changes the data of the Lemon Squeezy account that created the key (stores, products, orders, subscriptions, customers, webhooks and more), in live or test mode according to where the key was made.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create it in the Lemon Squeezy dashboard under the API settings. A key is made in either live mode or test mode and is valid for a year."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from a webhook you set up. Grants no access to Lemon Squeezy.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "You choose it when you create the webhook. Lemon Squeezy allows any string, normally random, of 6 to 40 characters, and never returns it; paste the same value here."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.lemonsqueezy.com",
                    "https://www.lemonsqueezy.com/terms",
                    "https://docs.lemonsqueezy.com/",
                    "https://docs.lemonsqueezy.com/api",
                    "https://www.lemonsqueezy.com/help",
                    "https://docs.lemonsqueezy.com/api/getting-started/changelog"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.lemonsqueezy.com/api/getting-started/requests",
                    "https://docs.lemonsqueezy.com/help/webhooks/signing-requests"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.lemonsqueezy.com/api/getting-started/requests",
                    "https://docs.lemonsqueezy.com/api/users/retrieve-user",
                    "https://docs.lemonsqueezy.com/api/stores/list-all-stores",
                    "https://docs.lemonsqueezy.com/api/orders/list-all-orders",
                    "https://docs.lemonsqueezy.com/api/subscriptions/list-all-subscriptions",
                    "https://docs.lemonsqueezy.com/api/webhooks/list-all-webhooks",
                    "https://docs.lemonsqueezy.com/api/webhooks/create-webhook",
                    "https://docs.lemonsqueezy.com/api/webhooks/delete-webhook"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.lemonsqueezy.com/help/webhooks",
                    "https://docs.lemonsqueezy.com/help/webhooks/signing-requests",
                    "https://docs.lemonsqueezy.com/help/webhooks/webhook-requests",
                    "https://docs.lemonsqueezy.com/help/webhooks/event-types",
                    "https://docs.lemonsqueezy.com/api/webhooks/create-webhook",
                    "https://docs.lemonsqueezy.com/api/webhooks/delete-webhook"
                ]
            }
        }
    }
};
