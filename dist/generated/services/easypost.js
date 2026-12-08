export default {
    "format": 1,
    "id": "easypost",
    "name": "EasyPost",
    "reference": {
        "domain": "easypost.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "EasyPost API key",
                "permissions": "Test and production keys grant account access in their own mode. The catalog reads shipments.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy a Test or Production API key from the EasyPost dashboard for the desired mode."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.easypost.com/docs/shipments",
                "base_url": "https://api.easypost.com/v2",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /shipments?page_size=1",
                    "response_fields": [
                        "shipments"
                    ]
                },
                "actions": [
                    {
                        "name": "list_recent_shipments",
                        "request": "GET /shipments",
                        "summary": "List shipments from the default recent shipment window.",
                        "input": {
                            "page_size": {
                                "type": "integer",
                                "description": "Number of shipments to return, up to 100."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.easypost.com/docs/authentication",
                    "https://docs.easypost.com/docs/shipments"
                ],
                "quote": "no password is required"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.easypost.com/docs/shipments"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.easypost_owner_read_receipt",
                "detail": "An authorized account key and a positive live read receipt remain pending."
            }
        ]
    }
};
