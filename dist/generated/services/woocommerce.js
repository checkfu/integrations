export default {
    "format": 1,
    "id": "woocommerce",
    "name": "WooCommerce",
    "reference": {
        "domain": "woocommerce.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "host",
                "label": "WooCommerce store hostname",
                "placeholder": "store.example.com",
                "help": "Use a store serving /wp-json at the site root. Select a WordPress permalink structure other than Plain.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "read_key": {
                "type": "secret",
                "label": "WooCommerce REST API Read key",
                "permissions": "Read what the associated WordPress user can access. Create a Read key under WooCommerce Settings, Advanced, REST API.",
                "fields": [
                    {
                        "id": "consumer_key",
                        "label": "Consumer key",
                        "secret": true
                    },
                    {
                        "id": "consumer_secret",
                        "label": "Consumer secret",
                        "secret": true
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "read_key",
                        "send": {
                            "basic": {
                                "username": "{consumer_key}",
                                "password": "{consumer_secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /wp-json/wc/v3/products?per_page=1&status=publish&_fields=id"
                },
                "actions": [
                    {
                        "name": "list_published_products",
                        "request": "GET /wp-json/wc/v3/products?per_page=10&status=publish",
                        "summary": "List up to ten published products in this store."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-WC-Webhook-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.X-WC-Webhook-Topic}",
                "event_id": "{header.X-WC-Webhook-Delivery-ID}"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.woocommerce.com/docs/apis/rest-api/authentication",
                    "https://woocommerce.com/document/woocommerce-rest-api/"
                ],
                "quote": "the REST API Consumer Key as the username and the REST API Consumer Secret as the password."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.woocommerce.com/docs/apis/rest-api/",
                    "https://developer.wordpress.org/reference/functions/get_rest_url/",
                    "https://developer.woocommerce.com/docs/apis/rest-api/v3/products/",
                    "https://developer.wordpress.org/rest-api/using-the-rest-api/global-parameters/"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.woocommerce.com/docs/apis/rest-api/v3/webhooks/",
                    "https://woocommerce.com/document/webhooks/"
                ],
                "quote": "a base64 encoded HMAC-SHA256 hash of the payload."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.woocommerce.com/docs/features/mcp/"
                ],
                "quote": "Remote HTTP connections authenticate using a WordPress username and an Application Password."
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.unsigned_activation_ping",
                "detail": "Store setup needs a response to the initial unsigned ping. Delivery verification awaits an independent vendor fixture with a known signing key."
            },
            {
                "surface": "mcp",
                "needs": "mcp.store_probe",
                "detail": "The developer-preview MCP endpoint needs the WordPress MCP Adapter and a configured store for qualification."
            }
        ]
    }
};
