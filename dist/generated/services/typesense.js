export default {
    "format": 1,
    "id": "typesense",
    "name": "Typesense",
    "reference": {
        "domain": "typesense.org",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Typesense Cloud nearest-node hostname",
                "placeholder": "example.a1.typesense.net",
                "host": {
                    "suffixes": [
                        "a1.typesense.net"
                    ]
                },
                "help": "Copy the HTTPS nearest-node hostname from the Typesense Cloud cluster."
            },
            {
                "id": "collection",
                "label": "Collection name",
                "placeholder": "products",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "help": "Enter the name of the one collection the API key is allowed to read."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Typesense collection API key",
                "permissions": "Use a cluster key restricted to reading the selected collection's metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Collection API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://typesense.org/docs/latest/api/collections.html#retrieve-a-collection",
                "base_url": "https://{host}",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-TYPESENSE-API-KEY",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "host": "cluster.a1.typesense.net",
                                "collection": "products"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://cluster.a1.typesense.net/collections/products"
                            },
                            "auth_headers": {
                                "X-TYPESENSE-API-KEY": "fixture"
                            },
                            "response": {
                                "body": {
                                    "name": "products",
                                    "num_documents": 0
                                },
                                "account": null
                            },
                            "action": "get_collection"
                        }
                    ],
                    "request": "GET /collections/{collection}",
                    "response_fields": [
                        "name",
                        "num_documents"
                    ]
                },
                "actions": [
                    {
                        "name": "get_collection",
                        "request": "GET /collections/{collection}",
                        "response_media_type": "application/json",
                        "summary": "Read the selected collection's schema and metadata.",
                        "examples": [
                            {
                                "settings": {
                                    "host": "cluster.a1.typesense.net",
                                    "collection": "products"
                                },
                                "input": {},
                                "request": {
                                    "method": "GET",
                                    "url": "https://cluster.a1.typesense.net/collections/products",
                                    "headers": {
                                        "Accept": "application/json"
                                    }
                                },
                                "operation": {
                                    "path": "/collections/products",
                                    "status": 200,
                                    "media_type": "application/json"
                                }
                            }
                        ]
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://typesense.org/docs/latest/api/collections.html",
                    "https://typesense.org/docs/latest/api/api-keys.html",
                    "https://typesense.org/docs/guide/typesense-cloud/search-delivery-network.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.typesense_owner_collection_receipt",
                "detail": "Verify collection metadata with the owner-authorized cluster key. This route is for the documented Cloud nearest-node hostname."
            }
        ]
    }
};
