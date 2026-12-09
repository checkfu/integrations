export default {
    "format": 1,
    "id": "zuora",
    "name": "Zuora",
    "reference": {
        "domain": "zuora.com",
        "categories": [
            "commerce"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://rest.zuora.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /object-metadata/Account?context=OQ",
                    "response_fields": [
                        "type",
                        "title"
                    ],
                    "expect": {
                        "type": "object"
                    },
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://rest.zuora.com/object-metadata/Account?context=OQ"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "type": "object",
                                    "title": "Account",
                                    "properties": {
                                        "id": {
                                            "type": "string"
                                        }
                                    }
                                },
                                "account": null
                            },
                            "action": "get_account_schema"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_account_schema",
                        "request": "GET /object-metadata/Account?context=OQ",
                        "summary": "Read the Account Object Query schema, including tenant field definitions."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a US Production Cloud 2 OAuth access token with read access to Object Query metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.zuora.com/v1-api-reference/api/metadata/retrievemetadataobjectschema",
                    "https://developer.zuora.com/other-api/quickstart-api-intro"
                ],
                "quote": "GET /object-metadata/{objectName}"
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
