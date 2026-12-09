export default {
    "format": 1,
    "id": "statuspage",
    "name": "Statuspage",
    "reference": {
        "domain": "statuspage.io",
        "categories": [
            "incident-management"
        ],
        "settings": [
            {
                "id": "page_id",
                "label": "Statuspage page ID",
                "placeholder": "gytm4qzbx9t6",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Copy the page ID from API info in the Statuspage management interface."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Statuspage management API key",
                "permissions": "Use an active organization key authorized for the selected management page.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Statuspage API key",
                        "secret": true,
                        "help": "An account owner can issue a current API key with an expiration in API info."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.statuspage.io/",
                "base_url": "https://api.statuspage.io/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "OAuth {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "page_id": "sample"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.statuspage.io/v1/pages/sample"
                            },
                            "auth_headers": {
                                "Authorization": "OAuth fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "sample",
                                    "name": "Example status page"
                                },
                                "account": "sample"
                            },
                            "action": "get_page"
                        }
                    ],
                    "request": "GET /pages/{page_id}",
                    "account": "{id}",
                    "response_fields": [
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_page",
                        "request": "GET /pages/{page_id}",
                        "summary": "Read the selected page's profile through the authorized management API.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.statuspage.io/",
                    "https://support.atlassian.com/statuspage/docs/create-and-manage-api-keys/",
                    "https://support.atlassian.com/statuspage/docs/what-are-the-different-apis-under-statuspage/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.statuspage_owner_page",
                "detail": "Verify that a current organization key can read the intended management page. Public status APIs are a separate surface."
            }
        ]
    }
};
