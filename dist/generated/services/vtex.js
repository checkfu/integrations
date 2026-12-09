export default {
    "format": 1,
    "id": "vtex",
    "name": "VTEX",
    "reference": {
        "domain": "vtex.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "store",
                "label": "VTEX account name",
                "placeholder": "example",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter the account name from the production VTEX hostname."
            },
            {
                "id": "product_id",
                "label": "Catalog product ID",
                "placeholder": "42",
                "pattern": "^[1-9][0-9]{0,9}$",
                "help": "Enter an existing product ID readable by the application key."
            }
        ],
        "credentials": {
            "app_key_pair": {
                "type": "secret",
                "label": "VTEX application key and token",
                "permissions": "Use an application key and token authorized to read products on this account.",
                "fields": [
                    {
                        "id": "app_key",
                        "label": "Application key",
                        "secret": true
                    },
                    {
                        "id": "app_token",
                        "label": "Application token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.vtex.com/docs/api-reference/catalog-api#product",
                "base_url": "https://{store}.vtexcommercestable.com.br",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "app_key_pair",
                        "send": {
                            "header": "X-VTEX-API-AppToken",
                            "value": "{app_token}",
                            "headers": {
                                "X-VTEX-API-AppKey": "{app_key}"
                            }
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "app_key_pair",
                            "settings": {
                                "store": "fixture",
                                "product_id": "42"
                            },
                            "credential_values": {
                                "app_key": "fixture-key",
                                "app_token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture.vtexcommercestable.com.br/api/catalog/pvt/product/42"
                            },
                            "auth_headers": {
                                "X-VTEX-API-AppKey": "fixture-key",
                                "X-VTEX-API-AppToken": "fixture-token"
                            },
                            "setup_credentials": [],
                            "response": {
                                "body": {
                                    "Id": 42,
                                    "Name": "Fixture product"
                                },
                                "account": null
                            },
                            "action": "get_product",
                            "denied_status": 403
                        }
                    ],
                    "request": "GET /api/catalog/pvt/product/{product_id}",
                    "response_fields": [
                        "Id",
                        "Name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_product",
                        "request": "GET /api/catalog/pvt/product/{product_id}",
                        "response_media_type": "application/json",
                        "summary": "Read one product in the selected account's private catalog."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.vtex.com/docs/api-reference/catalog-api#product",
                    "https://developers.vtex.com/docs/guides/api-authentication-using-api-keys",
                    "https://developers.vtex.com/docs/guides/managing-products"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vtex_owner_product_receipt",
                "detail": "Verify the product read with a scoped application key pair from the account owner. Guided credential checking requires support for saving both secret fields."
            }
        ]
    }
};
