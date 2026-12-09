export default {
    "format": 1,
    "id": "zendesk-sell",
    "name": "Zendesk Sell",
    "reference": {
        "domain": "zendesk.com",
        "categories": [
            "crm"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.getbase.com/v2",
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
                    "request": "GET /users/self",
                    "account": "{data.id}",
                    "response_fields": [
                        "data.id"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.getbase.com/v2/users/self"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "id": 42
                                    },
                                    "meta": {
                                        "type": "user"
                                    }
                                },
                                "account": "42"
                            },
                            "action": "read_current_user"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_current_user",
                        "request": "GET /users/self",
                        "summary": "Read the Zendesk Sell user associated with the access token."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use an agent's Zendesk Sell access token. Zendesk schedules Sell retirement for August 31, 2027.",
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
                    "https://developer.zendesk.com/api-reference/sales-crm/resources/users/#retrieve-an-authenticating-user",
                    "https://support.zendesk.com/hc/en-us/articles/9591462550042-Announcing-the-retiring-of-Zendesk-Sell"
                ],
                "quote": "Returns a single authenticating user"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential."
            }
        ]
    }
};
