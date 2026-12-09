export default {
    "format": 1,
    "id": "printful",
    "name": "Printful",
    "reference": {
        "domain": "printful.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "store_id",
                "label": "Printful store ID",
                "help": "Enter the numeric ID of the Printful store authorized by the token.",
                "placeholder": "123",
                "pattern": "^[1-9][0-9]{0,19}$"
            }
        ],
        "credentials": {
            "private_token": {
                "type": "secret",
                "label": "Printful private token",
                "permissions": "Use a store-level private token for the selected store.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private token",
                        "secret": true,
                        "help": "Issue a Private Token in the Printful Developer Portal for your own store."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.printful.com/docs/",
                "base_url": "https://api.printful.com",
                "accepts": [
                    {
                        "credential": "private_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /stores/{store_id}",
                    "expect": {
                        "code": 200
                    },
                    "response_fields": [
                        "result.id",
                        "result.type",
                        "result.name"
                    ],
                    "examples": [
                        {
                            "credential": "private_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.printful.com/stores/123"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "code": 200,
                                    "result": {
                                        "id": 123,
                                        "type": "native",
                                        "name": "Fixture"
                                    }
                                },
                                "account": null
                            },
                            "settings": {
                                "store_id": "123"
                            },
                            "action": "get_store",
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
                        "name": "get_store",
                        "request": "GET /stores/{store_id}",
                        "summary": "Read the selected store's ID, type and name."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.printful.com/docs/"
                ],
                "quote": "Get basic information about a store based on provided ID"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.printful.com/docs/",
                    "https://developers.printful.com/docs/edm/"
                ],
                "quote": "Authorization: Bearer {token}"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.printful.com/docs/v2-beta/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.printful_owner_store",
                "detail": "Verify the selected-store response with a real private token. The v1 specification declares stores_list for this operation. The Embedded Designer guide documents stores_list/read for the store list endpoint. Read-only scope acceptance for the selected-store endpoint remains unverified. The response has a numeric record ID and the check omits it from the account identity."
            },
            {
                "surface": "events",
                "needs": "events.printful_v2_signed_delivery",
                "detail": "Verify Printful v2 beta delivery against a signed payload, then exercise event identity and the authorized subscription lifecycle."
            }
        ]
    }
};
