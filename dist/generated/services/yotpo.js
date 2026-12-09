export default {
    "format": 1,
    "id": "yotpo",
    "name": "Yotpo",
    "reference": {
        "domain": "yotpo.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "store_id",
                "label": "Yotpo store ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "placeholder": "fixture-store",
                "help": "Copy the store ID, also called the app key, from Yotpo admin."
            }
        ],
        "credentials": {
            "store_token": {
                "type": "secret",
                "label": "Yotpo store access token",
                "permissions": "The merchant token grants access to Core and Reviews APIs for its store. This check reads one product page.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Store access token",
                        "secret": true,
                        "help": "Exchange this store's API secret for an access token using the Yotpo Core API. Enter the access token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.yotpo.com/core/v3",
                "accepts": [
                    {
                        "credential": "store_token",
                        "send": {
                            "header": "X-Yotpo-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /stores/{store_id}/products?limit=1",
                    "response_fields": [
                        "products"
                    ],
                    "examples": [
                        {
                            "credential": "store_token",
                            "settings": {
                                "store_id": "fixture-store"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.yotpo.com/core/v3/stores/fixture-store/products?limit=1"
                            },
                            "auth_headers": {
                                "X-Yotpo-Token": "fixture"
                            },
                            "action": "list_first_product",
                            "response": {
                                "body": {
                                    "products": [
                                        {
                                            "yotpo_id": 1153559455,
                                            "external_id": "23234",
                                            "name": "Fixture"
                                        }
                                    ],
                                    "pagination": {
                                        "next_page_info": "fixture-page"
                                    }
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "reviews": []
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "store_id",
                                    "value": "../stores"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_product",
                        "request": "GET /stores/{store_id}/products?limit=1",
                        "summary": "Read at most one product and its pagination metadata from the selected merchant store.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.yotpo.com/reference/retrieve-products",
                    "https://docs.yotpo.com/"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.yotpo.com/reference/authentication"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_store_token_receipt",
                "detail": "Verify one product page with a merchant-owned token, including the response from an empty store. App partner authorization and managed token exchange require separate verification."
            }
        ]
    }
};
