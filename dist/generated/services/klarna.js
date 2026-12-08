export default {
    "format": 1,
    "id": "klarna",
    "name": "Klarna",
    "reference": {
        "domain": "klarna.com",
        "categories": [
            "payments"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Klarna region and environment",
                "default": "europe",
                "choices": [
                    {
                        "value": "europe",
                        "label": "Europe",
                        "hosts": {
                            "api": "api.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "north_america",
                        "label": "North America",
                        "hosts": {
                            "api": "api-na.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "oceania",
                        "label": "Oceania",
                        "hosts": {
                            "api": "api-oc.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "europe_playground",
                        "label": "Europe playground",
                        "hosts": {
                            "api": "api.playground.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "north_america_playground",
                        "label": "North America playground",
                        "hosts": {
                            "api": "api-na.playground.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "oceania_playground",
                        "label": "Oceania playground",
                        "hosts": {
                            "api": "api-oc.playground.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "order_id",
                "label": "Klarna order ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Use the Klarna order UUID returned for an order in the selected merchant environment."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Klarna merchant API key",
                "permissions": "The credential is tied to the merchant ID. Use the key issued for the selected region and environment.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Use the API key retrieved from the Klarna Partner Portal."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/ordermanagement/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Basic {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /orders/{order_id}",
                    "response_fields": [
                        "order_id",
                        "status"
                    ]
                },
                "actions": [
                    {
                        "name": "get_order",
                        "request": "GET /orders/{order_id}",
                        "summary": "Read the selected order's status and amounts. The order can include the customer's address."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.klarna.com/acquirer/klarna/get-started/integration-resilience/api-urls/",
                    "https://docs.klarna.com/acquirer/klarna/after-payments/order-management/manage-orders-with-the-api/view-and-change-orders/"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.klarna.com/acquirer/klarna/get-started/integration-resilience/authentication/"
                ],
                "quote": "Authorization: Basic <API key>"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.klarna_owner_order",
                "detail": "Verify an owner-issued merchant key against one existing order in the matching environment."
            }
        ]
    }
};
