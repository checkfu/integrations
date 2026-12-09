export default {
    "format": 1,
    "id": "omnisend",
    "name": "Omnisend",
    "reference": {
        "domain": "omnisend.com",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Omnisend segments API key",
                "permissions": "Use a brand API key with the least access needed to list segments.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Issue a brand key from Omnisend's API keys settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.omnisend.com/api",
                "headers": {
                    "Omnisend-Version": "2026-03-15"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Omnisend-API-Key {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /segments?limit=1",
                    "response_fields": [
                        "segments",
                        "paging"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.omnisend.com/api/segments?limit=1",
                                "headers": {
                                    "Omnisend-Version": "2026-03-15"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Omnisend-API-Key fixture"
                            },
                            "action": "list_first_segment",
                            "response": {
                                "body": {
                                    "segments": [],
                                    "paging": {
                                        "hasMore": false
                                    }
                                },
                                "account": null
                            }
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_segment",
                        "request": "GET /segments?limit=1",
                        "summary": "Read the first segment in the selected brand and its pagination metadata."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://api-docs.omnisend.com/reference/overview",
                    "https://api-docs.omnisend.com/reference/get_segments",
                    "https://api-docs.omnisend.com/reference/pagination"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://api-docs.omnisend.com/reference/authentication",
                    "https://support.omnisend.com/en/articles/1061890-generate-an-api-key-in-omnisend"
                ],
                "quote": "Authorization: Omnisend-API-Key YOUR-API-KEY"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.omnisend_brand_segment",
                "detail": "Verify the minimum API key permissions and a returned segment page against the dated stable API."
            }
        ]
    }
};
