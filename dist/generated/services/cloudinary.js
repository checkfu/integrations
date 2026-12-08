export default {
    "format": 1,
    "id": "cloudinary",
    "name": "Cloudinary",
    "reference": {
        "domain": "cloudinary.com",
        "categories": [
            "files",
            "storage"
        ],
        "settings": [
            {
                "id": "cloud_name",
                "label": "Cloud name",
                "placeholder": "fixture-cloud",
                "pattern": "^[A-Za-z][A-Za-z0-9-]{1,127}$",
                "help": "Enter the cloud name shown for your Cloudinary product environment."
            },
            {
                "id": "region",
                "label": "Cloudinary data center",
                "help": "Most product environments use US. Select EU or Asia Pacific if your Enterprise environment was provisioned there.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.cloudinary.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "api-eu.cloudinary.com"
                        }
                    },
                    {
                        "value": "ap",
                        "label": "Asia Pacific",
                        "hosts": {
                            "api": "api-ap.cloudinary.com"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Cloudinary API key and secret",
                "permissions": "The credential has the API access assigned to the key for the product environment. The check and action read image asset metadata.",
                "two_secrets": {
                    "fields": [
                        "key",
                        "secret"
                    ],
                    "reason": "Cloudinary uses the API key as the HTTP Basic username and the API secret as the password.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the Admin API key from the API Keys page of Console Settings."
                    },
                    {
                        "id": "secret",
                        "label": "API secret",
                        "secret": true,
                        "help": "Enter the API secret corresponding to this key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://cloudinary.com/documentation/admin_api",
                "base_url": "https://{region.api}/v1_1/{cloud_name}",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": "{secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /resources/image/upload?max_results=1",
                    "response_fields": [
                        "resources"
                    ]
                },
                "actions": [
                    {
                        "name": "list_image_assets",
                        "request": "GET /resources/image/upload?max_results=10",
                        "response_media_type": "application/json",
                        "summary": "Read up to ten uploaded image asset records in the selected product environment, including asset identifiers, delivery URLs, dimensions and the next-page cursor when present."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudinary.com/documentation/admin_api"
                ],
                "quote": "The API uses Basic Authentication over secure HTTP."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudinary.com/documentation/admin_api",
                    "https://cloudinary.com/documentation/list_assets"
                ]
            },
            "cloud_name": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudinary.com/documentation/solution_overview"
                ],
                "quote": "2-128 alphanumeric and hyphen characters, starting with a letter"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudinary.com/documentation/cloudinary_llm_mcp"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://cloudinary.com/documentation/notifications"
                ],
                "quote": "X-Cld-Signature"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.cloudinary_owner_read_receipt",
                "detail": "An owner-issued credential and a successful image listing from the configured product environment remain pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.cloudinary_scoped_owner_connection",
                "detail": "The vendor documents asset management MCP servers with write operations. A read-restricted configuration and authenticated tool receipt remain pending."
            },
            {
                "surface": "events",
                "needs": "events.cloudinary_signed_delivery",
                "detail": "The notification reference documents signature and timestamp headers. Exact signed delivery bytes and a registration receipt remain pending."
            }
        ]
    }
};
