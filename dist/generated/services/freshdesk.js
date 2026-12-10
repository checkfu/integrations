export default {
    "format": 1,
    "id": "freshdesk",
    "name": "Freshdesk",
    "reference": {
        "domain": "freshdesk.com",
        "categories": [
            "customer-support"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{subdomain}.freshdesk.com/mcp",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://{subdomain}.freshdesk.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{token}",
                                "password": "X"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/agents/me"
                }
            },
            "poll": [
                {
                    "id": "updated_tickets",
                    "summary": "Read updated tickets visible to the Freshdesk agent. Freshdesk caps the list at 300 pages.",
                    "credential": "api_key",
                    "request": "GET /api/v2/tickets",
                    "query": {
                        "order_by": "updated_at",
                        "order_type": "asc",
                        "per_page": 25
                    },
                    "page_size_parameter": "per_page",
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_since",
                        "page_parameter": "page",
                        "precision_ms": 1000,
                        "max_pages": 300
                    },
                    "examples": [
                        {
                            "source": "https://developers.freshdesk.com/api/#list_all_tickets",
                            "inputs": {},
                            "settings": {
                                "subdomain": "acme"
                            },
                            "host": "acme.freshdesk.com",
                            "request": {
                                "url": "https://acme.freshdesk.com/api/v2/tickets?order_by=updated_at&order_type=asc&per_page=25&updated_since=2015-08-17T12%3A02%3A07Z"
                            },
                            "start": "2015-08-17T12:02:08Z",
                            "body": [
                                {
                                    "id": 17,
                                    "updated_at": "2015-08-17T12:02:07Z"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshdesk subdomain",
                "placeholder": "acme",
                "help": "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Freshdesk API key",
                "permissions": "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Your personal API key, shown below the change-password section of your profile settings in the Freshdesk support portal."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.freshworks.com/freshdesk/",
                    "https://www.freshworks.com/freshdesk/pricing/",
                    "https://developers.freshdesk.com/api/",
                    "https://www.freshworks.com/terms/"
                ]
            },
            "settings": {
                "read": "2026-11-29",
                "from": [
                    "https://support.freshdesk.com/support/solutions/articles/50000012670-model-context-protocol-mcp-integration-in-freshdesk-eap-"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://support.freshdesk.com/support/solutions/articles/50000014411",
                    "https://developers.freshdesk.com/api/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://support.freshdesk.com/support/solutions/articles/50000012670-model-context-protocol-mcp-integration-in-freshdesk-eap-",
                    "https://support.freshdesk.com/support/solutions/articles/50000014411"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.freshdesk.com/api/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://support.freshdesk.com/support/solutions/articles/132589-using-webhooks-in-automation-rules"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.freshdesk.com/api/#list_all_tickets",
                    "https://developers.freshdesk.com/api/#pagination"
                ],
                "quote": "A maximum of 300 pages (30000 tickets) will be returned."
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.freshdesk_owner_ticket_receipt",
                "detail": "The documented ticket list and pagination are covered. A live tenant receipt with an agent key and a subsequent page remains pending."
            }
        ]
    }
};
