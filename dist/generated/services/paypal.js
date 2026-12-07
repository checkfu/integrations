export default {
    "format": 1,
    "id": "paypal",
    "name": "PayPal",
    "reference": {
        "domain": "paypal.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json",
                "more_descriptions": [
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/checkout_orders_v2.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payment_v2.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/shipping_shipment_tracking_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/catalogs_products_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_disputes_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/invoicing_v2.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_partner_referrals_v2.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payment-experience_web_experience_profiles_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/vault_payment_tokens_v3.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payouts_batch_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/billing_subscriptions_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/reporting_transactions_v1.json"
                ],
                "base_url": "https://api-m.paypal.com",
                "accepts": [
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /v1/notifications/webhooks"
                }
            }
        },
        "credentials": {
            "app": {
                "type": "client_credentials",
                "label": "PayPal app client ID and secret",
                "permissions": "Acts as your PayPal app on PayPal's live environment, with no person signing in: whatever the app was granted, which for the REST APIs can include creating orders, invoices and subscriptions and moving money. The token PayPal issues lasts expires_in seconds and is asked for again.",
                "token_url": "https://api-m.paypal.com/v1/oauth2/token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "Create a PayPal REST API app for the live environment, and copy its client ID and secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://newsroom.paypal-corp.com/media-resources",
                    "https://developer.paypal.com/",
                    "https://developer.paypal.com/api/rest",
                    "https://www.paypal.com/us/home"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paypal.com/api/rest/authentication/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paypal.com/ai-tools/mcp-server"
                ]
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json",
                    "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/README.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.paypal.com/api/rest/webhooks/rest/",
                    "https://developer.paypal.com/api/rest/webhooks/event-names/"
                ]
            }
        }
    }
};
