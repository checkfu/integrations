export default {
    "format": 1,
    "id": "personio",
    "name": "Personio",
    "reference": {
        "domain": "personio.com",
        "categories": [
            "hr"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.personio.de/v2",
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
                    "request": "GET /persons?limit=1",
                    "response_fields": [
                        "_data"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.personio.de/v2/persons?limit=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "_data": [
                                        {
                                            "id": "fixture-person"
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "action": "read_first_person"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_first_person",
                        "request": "GET /persons?limit=1",
                        "summary": "Read one person within the token's Personio permissions."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a Personio v2 access token with the personio:persons:read scope.",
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
                    "https://developer.personio.de/reference/get_v2-persons",
                    "https://developer.personio.de/discuss/68d0f03ab9bae54bcbd48788"
                ],
                "quote": "List persons."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response pass the shared conformance checks. A live receipt needs an owner-issued credential."
            }
        ]
    }
};
