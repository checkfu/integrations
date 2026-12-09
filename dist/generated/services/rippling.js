export default {
    "format": 1,
    "id": "rippling",
    "name": "Rippling",
    "reference": {
        "domain": "rippling.com",
        "categories": [
            "hr"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Rippling API token",
                "permissions": "Select only companies.read. The token can read company records that the issuing user's permission profile allows.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "In the Developer app, open API credentials and create a token with companies.read. Copy it when it is shown."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://rest.ripplingapis.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /companies/?limit=1",
                    "response_fields": [
                        "results.0.id"
                    ],
                    "account": "{results.0.id}",
                    "examples": [
                        {
                            "credential": "api_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://rest.ripplingapis.com/companies/?limit=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "list_first_company",
                            "response": {
                                "body": {
                                    "results": [
                                        {
                                            "id": "507f1f77bcf86cd799439011",
                                            "name": "Fixture"
                                        }
                                    ],
                                    "next_link": null
                                },
                                "account": "507f1f77bcf86cd799439011"
                            },
                            "refused_responses": [
                                {
                                    "results": [],
                                    "next_link": null
                                },
                                {
                                    "results": [
                                        {
                                            "id": null,
                                            "name": "Fixture"
                                        }
                                    ],
                                    "next_link": null
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_company",
                        "request": "GET /companies/?limit=1",
                        "summary": "Read at most one company record visible to this token without expanding legal entities.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.rippling.com/documentation/rest-api/essentials/quickstart",
                    "https://developer.rippling.com/documentation/rest-api/reference/list-companies"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.rippling.com/documentation/rest-api/essentials/api-tokens"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_company_token_receipt",
                "detail": "Verify one company record with an account owner's companies.read token and confirm that the permission profile exposes its identifier."
            }
        ]
    }
};
