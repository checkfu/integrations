export default {
    "format": 1,
    "id": "people-data-labs",
    "name": "People Data Labs",
    "reference": {
        "domain": "peopledatalabs.com",
        "categories": [
            "analytics"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.peopledatalabs.com/v5",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "x-api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /company/clean?website=peopledatalabs.com",
                    "response_fields": [
                        "id",
                        "website"
                    ],
                    "expect": {
                        "status": 200,
                        "website": "peopledatalabs.com"
                    },
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.peopledatalabs.com/v5/company/clean?website=peopledatalabs.com"
                            },
                            "auth_headers": {
                                "x-api-key": "fixture-token"
                            },
                            "response": {
                                "body": {
                                    "status": 200,
                                    "id": "example_company",
                                    "name": "People Data Labs",
                                    "website": "peopledatalabs.com"
                                },
                                "account": null
                            }
                        }
                    ]
                }
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Use a People Data Labs API key with access to the Company Cleaner API.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.peopledatalabs.com/docs/quickstart-cleaner-apis.md"
                ],
                "quote": "company/clean?website=peopledatalabs.com"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
