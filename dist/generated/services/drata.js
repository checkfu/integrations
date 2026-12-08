export default {
    "format": 1,
    "id": "drata",
    "name": "Drata",
    "reference": {
        "domain": "drata.com",
        "categories": [
            "it-service-management"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Drata region",
                "help": "Use the region that hosts the Drata account.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "North America",
                        "hosts": {
                            "api": "public-api.drata.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "Europe",
                        "hosts": {
                            "api": "public-api.eu.drata.com"
                        }
                    },
                    {
                        "value": "apac",
                        "label": "Asia-Pacific",
                        "hosts": {
                            "api": "public-api.apac.drata.com"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Drata API key",
                "permissions": "Give the key the List Workspaces permission. The declared read accesses workspace metadata in the key's account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a key in Drata's API Keys settings and copy it at creation."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.drata.com/openapi/reference/v2/tag/Workspaces/",
                "base_url": "https://{region.api}/public/v2",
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
                    "request": "GET /workspaces?size=1",
                    "response_fields": [
                        "data"
                    ]
                },
                "actions": [
                    {
                        "name": "list_workspaces",
                        "request": "GET /workspaces?size=20",
                        "summary": "Read up to twenty accessible Drata workspaces and their metadata."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.drata.com/developer-portal/v2/recipes/create-an-api-key/",
                    "https://developers.drata.com/openapi/reference/v2/overview/"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.drata.com/api-docs/",
                    "https://developers.drata.com/openapi/reference/v2/tag/Workspaces/"
                ],
                "quote": "Requires Workspaces: List Workspaces permission."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.drata.com/developer-portal/v2/mcp-server/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.drata_owner_read_receipt",
                "detail": "A positive workspace list requires an owner-issued key with permission in the chosen region."
            },
            {
                "surface": "mcp",
                "needs": "mcp.drata_client_credentials",
                "detail": "Regional endpoints use the vendor's OAuth client setup. Registration and owner consent still need verification."
            }
        ]
    }
};
