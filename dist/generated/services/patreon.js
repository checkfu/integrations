export default {
    "format": 1,
    "id": "patreon",
    "name": "Patreon",
    "reference": {
        "domain": "patreon.com",
        "categories": [
            "commerce"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://www.patreon.com/api/oauth2/v2",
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
                    "request": "GET /identity",
                    "account": "{data.id}",
                    "response_fields": [
                        "data.id"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://www.patreon.com/api/oauth2/v2/identity"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-access-token"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "id": "42",
                                        "type": "user"
                                    }
                                },
                                "account": "42"
                            },
                            "action": "read_identity"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_identity",
                        "request": "GET /identity",
                        "summary": "Read the identity of the current Patreon user."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use an API v2 access token with the identity scope.",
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
                    "https://docs.patreon.com/"
                ],
                "quote": "GET /api/oauth2/v2/identity"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
