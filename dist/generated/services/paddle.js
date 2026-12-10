export default {
    "format": 1,
    "id": "paddle",
    "name": "Paddle",
    "surfaces": {
        "webhook": {
            "protocol": "paddle-hmac",
            "setup": "import",
            "secretPrefixes": [
                "pdl_ntfset_"
            ]
        }
    },
    "reference": {
        "domain": "paddle.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.paddle.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/PaddleHQ/paddle-openapi/main/v1/openapi.yaml",
                "document_operations": [
                    "get_api_root"
                ],
                "base_url": "https://api.paddle.com",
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
                    "request": "GET /",
                    "account": "{data.caller.account.name}"
                },
                "refused": [
                    {
                        "status": 403
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Access to Paddle > Events > Notifications for the account that sends the events.",
                "setup": [
                    "In Paddle, go to Events > Notifications and click New destination.",
                    "Enter a description, choose the notification type webhook endpoint (URL), and set the API version and usage type.",
                    "Enter this as the URL: {events_url}",
                    "Choose the events you want to receive; only the events you check are sent.",
                    "Click Save destination.",
                    "Paddle's page documents the destination's secret key only in the API response that creates it (endpoint_secret_key, beginning pdl_ntfset_). Copy it into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Paddle-Signature",
                    "header_format": "ts={timestamp};h1={signature}",
                    "header_separator": ";",
                    "signed_content": "{timestamp}:{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": 5
                    }
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.event_id}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "occurred_at": {
                    "value": "{body.occurred_at}",
                    "unit": "iso"
                },
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /notification-settings",
                    "body": {
                        "description": "Agent events",
                        "type": "url",
                        "destination": "{events_url}",
                        "subscribed_events": "{types}"
                    },
                    "secret": {
                        "from_response": "{data.endpoint_secret_key}"
                    },
                    "id": "{data.id}",
                    "unsubscribe": "DELETE /notification-settings/{subscription_id}",
                    "expect": {
                        "data.active": true,
                        "data.type": "url"
                    },
                    "event_types": [
                        "address.created",
                        "address.imported",
                        "address.updated",
                        "adjustment.created",
                        "adjustment.updated",
                        "api_key_exposure.created",
                        "api_key.created",
                        "api_key.expired",
                        "api_key.expiring",
                        "api_key.revoked",
                        "api_key.updated",
                        "business.created",
                        "business.imported",
                        "business.updated",
                        "client_token.created",
                        "client_token.revoked",
                        "client_token.updated",
                        "customer.created",
                        "customer.imported",
                        "customer.updated",
                        "discount_group.created",
                        "discount_group.updated",
                        "discount.created",
                        "discount.imported",
                        "discount.updated",
                        "payment_method.deleted",
                        "payment_method.saved",
                        "payout.created",
                        "payout.paid",
                        "price.created",
                        "price.imported",
                        "price.updated",
                        "product.created",
                        "product.imported",
                        "product.updated",
                        "report.created",
                        "report.updated",
                        "subscription.activated",
                        "subscription.canceled",
                        "subscription.created",
                        "subscription.imported",
                        "subscription.past_due",
                        "subscription.paused",
                        "subscription.resumed",
                        "subscription.trialing",
                        "subscription.updated",
                        "transaction.billed",
                        "transaction.canceled",
                        "transaction.completed",
                        "transaction.created",
                        "transaction.paid",
                        "transaction.past_due",
                        "transaction.payment_failed",
                        "transaction.ready",
                        "transaction.revised",
                        "transaction.updated"
                    ],
                    "response_callback_url": "data.destination",
                    "response_events": "data.subscribed_events",
                    "response_events_format": {
                        "item_field": "name"
                    },
                    "response_example": {
                        "source": "https://developer.paddle.com/api-reference/notification-settings/create-notification-setting/",
                        "request_url": "https://checks.example.com/received",
                        "request_events": [
                            "transaction.completed"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.paddle.com/notification-settings",
                            "body": {
                                "description": "Agent events",
                                "type": "url",
                                "destination": "https://checks.example.com/received",
                                "subscribed_events": [
                                    "transaction.completed"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.paddle.com/notification-settings/ntfset_0123456789abcdefghijklmnop"
                        },
                        "body": {
                            "data": {
                                "id": "ntfset_0123456789abcdefghijklmnop",
                                "type": "url",
                                "destination": "https://checks.example.com/received",
                                "active": true,
                                "include_sensitive_fields": false,
                                "subscribed_events": [
                                    {
                                        "name": "transaction.completed",
                                        "group": "Transaction",
                                        "available_versions": [
                                            1
                                        ]
                                    }
                                ],
                                "endpoint_secret_key": "pdl_ntfset_fixture-signing-secret"
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "address.created",
                        "summary": "Occurs when an address is created."
                    },
                    {
                        "type": "address.imported",
                        "summary": "Occurs when an address is imported."
                    },
                    {
                        "type": "address.updated",
                        "summary": "Occurs when an address is updated."
                    },
                    {
                        "type": "adjustment.created",
                        "summary": "Occurs when an adjustment is created."
                    },
                    {
                        "type": "adjustment.updated",
                        "summary": "Occurs when an adjustment is updated."
                    },
                    {
                        "type": "api_key_exposure.created",
                        "summary": "Occurs when an API key has been exposed."
                    },
                    {
                        "type": "api_key_rotation.created",
                        "summary": "Occurs when an API key is rotated."
                    },
                    {
                        "type": "api_key_rotation.updated",
                        "summary": "Occurs when an API key rotation's status changes."
                    },
                    {
                        "type": "api_key.created",
                        "summary": "Occurs when an API key is created."
                    },
                    {
                        "type": "api_key.expired",
                        "summary": "Occurs when an API key has expired."
                    },
                    {
                        "type": "api_key.expiring",
                        "summary": "Occurs when an API key expires in 7 days."
                    },
                    {
                        "type": "api_key.revoked",
                        "summary": "Occurs when an API key has been revoked."
                    },
                    {
                        "type": "api_key.updated",
                        "summary": "Occurs when an API key is updated."
                    },
                    {
                        "type": "business.created",
                        "summary": "Occurs when a business is created."
                    },
                    {
                        "type": "business.imported",
                        "summary": "Occurs when a business is imported."
                    },
                    {
                        "type": "business.updated",
                        "summary": "Occurs when a business is updated."
                    },
                    {
                        "type": "client_token.created",
                        "summary": "Occurs when a client-side token is created."
                    },
                    {
                        "type": "client_token.revoked",
                        "summary": "Occurs when a client-side token is revoked."
                    },
                    {
                        "type": "client_token.updated",
                        "summary": "Occurs when a client-side token is updated."
                    },
                    {
                        "type": "customer.created",
                        "summary": "Occurs when a customer is created."
                    },
                    {
                        "type": "customer.imported",
                        "summary": "Occurs when a customer is imported."
                    },
                    {
                        "type": "customer.updated",
                        "summary": "Occurs when a customer is updated."
                    },
                    {
                        "type": "discount_group.created",
                        "summary": "Occurs when a discount group is created."
                    },
                    {
                        "type": "discount_group.updated",
                        "summary": "Occurs when a discount group is updated."
                    },
                    {
                        "type": "discount.created",
                        "summary": "Occurs when a discount is created."
                    },
                    {
                        "type": "discount.imported",
                        "summary": "Occurs when a discount is imported."
                    },
                    {
                        "type": "discount.updated",
                        "summary": "Occurs when a discount is updated."
                    },
                    {
                        "type": "meter.created",
                        "summary": "Occurs when a meter is created."
                    },
                    {
                        "type": "meter.updated",
                        "summary": "Occurs when a meter is updated."
                    },
                    {
                        "type": "payment_method.deleted",
                        "summary": "Occurs when a payment method is deleted."
                    },
                    {
                        "type": "payment_method.saved",
                        "summary": "Occurs when a payment method is saved."
                    },
                    {
                        "type": "payout.created",
                        "summary": "Occurs when a payout is initiated by Paddle."
                    },
                    {
                        "type": "payout.paid",
                        "summary": "Occurs when a payout is paid."
                    },
                    {
                        "type": "price.created",
                        "summary": "Occurs when a price is created."
                    },
                    {
                        "type": "price.imported",
                        "summary": "Occurs when a price is imported."
                    },
                    {
                        "type": "price.updated",
                        "summary": "Occurs when a price is updated."
                    },
                    {
                        "type": "product.created",
                        "summary": "Occurs when a product is created."
                    },
                    {
                        "type": "product.imported",
                        "summary": "Occurs when a product is imported."
                    },
                    {
                        "type": "product.updated",
                        "summary": "Occurs when a product is updated."
                    },
                    {
                        "type": "report.created",
                        "summary": "Occurs when a report is created."
                    },
                    {
                        "type": "report.updated",
                        "summary": "Occurs when a report is updated."
                    },
                    {
                        "type": "subscription.activated",
                        "summary": "Occurs when a subscription becomes active."
                    },
                    {
                        "type": "subscription.canceled",
                        "summary": "Occurs when a subscription is canceled."
                    },
                    {
                        "type": "subscription.created",
                        "summary": "Occurs when a subscription is created."
                    },
                    {
                        "type": "subscription.imported",
                        "summary": "Occurs when a subscription is imported."
                    },
                    {
                        "type": "subscription.past_due",
                        "summary": "Occurs when a subscription has an unpaid transaction. Its `status` changes to `past_due`."
                    },
                    {
                        "type": "subscription.paused",
                        "summary": "Occurs when a subscription is paused."
                    },
                    {
                        "type": "subscription.resumed",
                        "summary": "Occurs when a subscription is resumed after being paused."
                    },
                    {
                        "type": "subscription.trialing",
                        "summary": "Occurs when a subscription enters trial period."
                    },
                    {
                        "type": "subscription.updated",
                        "summary": "Occurs when a subscription is updated."
                    },
                    {
                        "type": "transaction.billed",
                        "summary": "Occurs when a transaction is billed. Its `status` field changes to `billed` and `billed_at` is populated."
                    },
                    {
                        "type": "transaction.canceled",
                        "summary": "Occurs when a transaction is canceled. Its `status` field changes to `canceled`."
                    },
                    {
                        "type": "transaction.completed",
                        "summary": "Occurs when a transaction is completed. Its status field changes to `completed`."
                    },
                    {
                        "type": "transaction.created",
                        "summary": "Occurs when a transaction is created."
                    },
                    {
                        "type": "transaction.paid",
                        "summary": "Occurs when a transaction is paid. Its status field changes to `paid`."
                    },
                    {
                        "type": "transaction.past_due",
                        "summary": "Occurs when a transaction becomes past due. Its `status` field changes to `past_due`."
                    },
                    {
                        "type": "transaction.payment_failed",
                        "summary": "Occurs when a payment fails for a transaction."
                    },
                    {
                        "type": "transaction.ready",
                        "summary": "Occurs when a transaction is ready to be billed. Its `status` field changes to `ready`."
                    },
                    {
                        "type": "transaction.revised",
                        "summary": "Occurs when a transaction is revised."
                    },
                    {
                        "type": "transaction.updated",
                        "summary": "Occurs when a transaction is updated."
                    },
                    {
                        "type": "usage_balance.depleted",
                        "summary": "Occurs when usage draws a customer's usage balance down to 0."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Paddle API key",
                "permissions": "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "pdl_live_apikey_...",
                        "help": "In Paddle, open My account > Settings > Authentication, choose the API keys tab and New API key. The key is shown once. A sandbox account has its own keys and its own addresses; this entry covers live."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Notification destination secret key",
                "permissions": "Proves an event came from Paddle. Grants no access to Paddle.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret key",
                        "secret": true,
                        "placeholder": "pdl_ntfset_...",
                        "help": "Paddle makes one secret key for each notification destination and returns it as endpoint_secret_key when the destination is created through the API. Use it exactly as shown; it is not decoded. It does not expire or rotate automatically."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.paddle.com/",
                    "https://www.paddle.com/pricing",
                    "https://www.paddle.com/legal/terms",
                    "https://developer.paddle.com/index.md",
                    "https://developer.paddle.com/api-reference.md",
                    "https://developer.paddle.com/changelog.md",
                    "https://paddlestatus.com"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paddle.com/sdks/ai/paddle-mcp.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paddle.com/api-reference/about/authentication",
                    "https://developer.paddle.com/api-reference/api-root/get-api-root.md",
                    "https://developer.paddle.com/sdks/specs/openapi.md"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paddle.com/api-reference/about/authentication",
                    "https://developer.paddle.com/webhooks/about/signature-verification/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paddle.com/webhooks/about/signature-verification/",
                    "https://developer.paddle.com/webhooks/about/how-webhooks-work",
                    "https://developer.paddle.com/webhooks/about/notification-destinations.md",
                    "https://developer.paddle.com/webhooks/about/respond-to-webhooks.md",
                    "https://developer.paddle.com/api-reference/notification-settings/create-notification-setting",
                    "https://developer.paddle.com/api-reference/notification-settings/delete-notification-setting.md",
                    "https://developer.paddle.com/llms/webhooks.txt"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.paddle_owner_destination_lifecycle",
                "detail": "Verify creation, signed delivery, and removal of an integration-owned destination with an owner-authorized notification_setting.write key. Deletion permanently removes the destination and its delivery logs."
            }
        ]
    }
};
