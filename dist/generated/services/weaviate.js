export default {
    "format": 1,
    "id": "weaviate",
    "name": "Weaviate",
    "reference": {
        "domain": "weaviate.io",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Weaviate Cloud REST hostname",
                "placeholder": "example.weaviate.cloud",
                "host": {
                    "suffixes": [
                        "weaviate.cloud"
                    ]
                },
                "help": "Copy the REST hostname from the Weaviate Cloud console."
            },
            {
                "id": "collection",
                "label": "Collection name",
                "placeholder": "Products",
                "pattern": "^[A-Z][A-Za-z0-9_]{0,127}$",
                "help": "Enter a collection whose definition the API key can read."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Weaviate Cloud API key",
                "permissions": "Give the key read access to the selected collection definition.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Weaviate API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.weaviate.io/weaviate/api/rest",
                "base_url": "https://{host}/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "host": "fixture.weaviate.cloud",
                                "collection": "Products"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://fixture.weaviate.cloud/v1/schema/Products"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "class": "Products",
                                    "properties": []
                                },
                                "account": null
                            },
                            "action": "get_collection",
                            "denied_status": 403
                        }
                    ],
                    "request": "GET /schema/{collection}",
                    "response_fields": [
                        "class",
                        "properties"
                    ]
                },
                "actions": [
                    {
                        "name": "get_collection",
                        "request": "GET /schema/{collection}",
                        "response_media_type": "application/json",
                        "summary": "Read the selected collection definition from Weaviate Cloud."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.weaviate.io/weaviate/api/rest",
                    "https://docs.weaviate.io/openapi.json",
                    "https://docs.weaviate.io/cloud/manage-clusters/connect"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.weaviate_owner_collection_receipt",
                "detail": "Verify the collection read and denied-key response on a cloud database with authentication enabled. Bulk import of the published Swagger 2.0 document is separate."
            }
        ]
    }
};
