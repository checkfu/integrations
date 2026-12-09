export default {
    "format": 1,
    "id": "shipstation",
    "name": "ShipStation",
    "reference": {
        "domain": "shipstation.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "ShipStation V2 API key",
                "permissions": "Acts on the ShipStation account that issued the key. The key can also authorize shipment and label operations.",
                "fields": [
                    {
                        "id": "token",
                        "label": "V2 API key",
                        "secret": true,
                        "help": "Generate a V2 key in ShipStation API Settings, or use the API customer key issued for the ShipStation API product."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.shipstation.com/apis/openapi/carriers/list_carriers.md",
                "base_url": "https://api.shipstation.com/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "API-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /carriers?page_size=1&include_extended_details=false",
                    "response_fields": [
                        "carriers"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.shipstation.com/v2/carriers?page_size=1&include_extended_details=false"
                            },
                            "auth_headers": {
                                "API-Key": "fixture"
                            },
                            "response": {
                                "body": {
                                    "carriers": []
                                },
                                "account": null
                            },
                            "action": "list_first_carrier"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_carrier",
                        "request": "GET /carriers?page_size=1&include_extended_details=false",
                        "summary": "Read the first connected carrier without the extended package or option lists.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "key": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.shipstation.com/authentication",
                    "https://docs.shipstation.com/api-overview"
                ],
                "quote": "include an `API-Key` header in each API call"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.shipstation.com/apis/openapi/carriers/list_carriers.md",
                    "https://docs.shipstation.com/apis/openapi"
                ],
                "quote": "List all carriers that have been added to this account."
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.shipstation.com/apis/docs/guides/webhooks-overview",
                    "https://docs.shipstation.com/apis/docs/guides/webhooks-validation"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.shipstation_v2_owner_receipt",
                "detail": "Verify the one-carrier response with a permitted account key. The credential check returns status without retaining carrier details. The named read is restricted to the documented V2 host."
            },
            {
                "surface": "events",
                "needs": "events.shipstation_v2_signed_registration",
                "detail": "Verify a ShipStation V2 signed delivery against the environment public key, its replay identity, and the create and remove receipts. V1 and V2 contracts differ."
            }
        ]
    }
};
