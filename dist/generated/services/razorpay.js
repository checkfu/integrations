export default {
    "format": 1,
    "id": "razorpay",
    "name": "Razorpay",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "razorpay.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.razorpay.com",
                "accepts": [
                    {
                        "credential": "api_keys",
                        "send": {
                            "basic": {
                                "username": "{key_id}",
                                "password": "{key_secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/payments?count=1"
                },
                "actions": [
                    {
                        "name": "list_payments",
                        "request": "GET /v1/payments",
                        "summary": "List payments, with optional from and to (Unix seconds), count (default 10, maximum 100) and skip."
                    },
                    {
                        "name": "get_payment",
                        "request": "GET /v1/payments/{id}",
                        "summary": "Fetch one payment by its ID."
                    },
                    {
                        "name": "list_orders",
                        "request": "GET /v1/orders",
                        "summary": "List orders, with optional authorized, receipt, from, to, count (default 10, maximum 100) and skip."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "by_hand": true,
                "requires": "Access to Accounts & Settings, Webhooks in the Razorpay Dashboard.",
                "setup": [
                    "In the Razorpay Dashboard, go to Accounts & Settings, then under Website and app settings click Webhooks.",
                    "Click Add New Webhook.",
                    "In the Webhook Setup pop-up, enter this as the URL: {events_url}",
                    "Enter a Secret (optional on Razorpay's side, but needed here to verify deliveries) and paste the same value into the box below.",
                    "Enter an Alert Email, which receives notices of failures and deactivation.",
                    "Under Active Events, select the events you want.",
                    "Click Create Webhook."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Razorpay-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "published Node SDK HMAC fixture",
                        "source": "https://raw.githubusercontent.com/razorpay/razorpay-node/master/test/utils/razorpay-utils.spec.js",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "123456",
                        "headers": {
                            "X-Razorpay-Signature": "2fe04e22977002e6c7cb553adab8b460cb9e2a4970d5953cb27a8472752e3bbc"
                        },
                        "body": "{\"a\":1,\"b\":2,\"c\":{\"d\":3}}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "event_type": "{body.event}",
                "event_id": "{header.x-razorpay-event-id}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "s"
                }
            }
        },
        "credentials": {
            "api_keys": {
                "type": "secret",
                "label": "Razorpay API key",
                "permissions": "Full use of the Razorpay API for one account and one mode: Razorpay gives separate Test and Live key sets, and Test keys do not accept customer payments.",
                "two_secrets": {
                    "fields": [
                        "key_id",
                        "key_secret"
                    ],
                    "reason": "Razorpay authenticates every API request with HTTP Basic, the Key ID as the username and the Key secret as the password.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "key_id",
                        "label": "Key ID",
                        "secret": true,
                        "help": "Generated in the Razorpay Dashboard under Account & Settings, API Keys. Test and Live modes have separate keys."
                    },
                    {
                        "id": "key_secret",
                        "label": "Key secret",
                        "secret": true,
                        "help": "Shown only when the key is generated, so save it then."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves an event came from Razorpay. Grants no access to Razorpay.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "The Secret you typed when adding the webhook in the Dashboard. It does not need to be your API key secret. If you change it, use the old one to validate retries of older requests."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://razorpay.com/us/",
                    "https://razorpay.com/docs/us/home.md",
                    "https://razorpay.com/terms/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://razorpay.com/docs/us/api/authentication",
                    "https://razorpay.com/docs/us/webhooks/setup-edit-payments",
                    "https://razorpay.com/docs/us/webhooks/validate-test"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://razorpay.com/docs/us/api/payments/fetch-all-payments",
                    "https://razorpay.com/docs/us/api/payments/fetch-with-id",
                    "https://razorpay.com/docs/us/api/orders/fetch-all"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://razorpay.com/docs/us/webhooks/validate-test",
                    "https://razorpay.com/docs/us/webhooks/setup-edit-payments",
                    "https://razorpay.com/docs/us/webhooks/best-practices",
                    "https://razorpay.com/docs/webhooks/payments.md",
                    "https://razorpay.com/docs/us/webhooks.md",
                    "https://razorpay.com/docs/webhooks/partners/onboarding-apis.md",
                    "https://raw.githubusercontent.com/razorpay/razorpay-node/master/lib/utils/razorpay-utils.js",
                    "https://raw.githubusercontent.com/razorpay/razorpay-node/master/test/utils/razorpay-utils.spec.js"
                ],
                "quote": "The hash signature is calculated using HMAC with SHA256 algorithm"
            }
        }
    }
};
