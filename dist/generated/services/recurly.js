export default {
    "format": 1,
    "id": "recurly",
    "name": "Recurly",
    "reference": {
        "domain": "recurly.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://v3.recurly.com",
                "headers": {
                    "Accept": "application/vnd.recurly.v2021-02-25+json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{token}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /sites?limit=1",
                    "expect": {
                        "object": "list"
                    },
                    "response_fields": [
                        "data"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture-access-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://v3.recurly.com/sites?limit=1",
                                "headers": {
                                    "Accept": "application/vnd.recurly.v2021-02-25+json"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Basic Zml4dHVyZS1hY2Nlc3MtdG9rZW46"
                            },
                            "response": {
                                "body": {
                                    "object": "list",
                                    "has_more": false,
                                    "next": null,
                                    "data": [
                                        {
                                            "id": "fixture-site"
                                        }
                                    ]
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
                "label": "Recurly private API key",
                "permissions": "Use a Recurly private REST API key. The request reads one available site.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private API key",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.recurly.com/recurly-subscriptions/v2021-02-25/reference/list_sites",
                    "https://docs.recurly.com/recurly-subscriptions/v2021-02-25/reference/getting-started-v2021-02-25",
                    "https://docs.recurly.com/recurly-subscriptions/docs/upgrade-to-api-v3",
                    "https://docs.recurly.com/recurly-recover/docs/api-reference"
                ],
                "quote": "Limit number of records 1-200"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "actions.static_accept",
                "detail": "The site check uses the documented versioned Accept header. Importing this read as a named tool needs that header to survive projection."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
