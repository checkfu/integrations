export default {
    "format": 1,
    "id": "plausible",
    "name": "Plausible Analytics",
    "reference": {
        "domain": "plausible.io",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "sites_key": {
                "type": "secret",
                "label": "Plausible Sites API key",
                "permissions": "Use a Sites API key issued for the selected team on an eligible Enterprise plan.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Sites API key",
                        "secret": true,
                        "help": "Select the team, then open Settings and API Keys to issue a Sites API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://plausible.io/docs/sites-api",
                "base_url": "https://plausible.io/api/v1",
                "accepts": [
                    {
                        "credential": "sites_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /sites?limit=1",
                    "response_fields": [
                        "sites",
                        "meta.limit"
                    ],
                    "examples": [
                        {
                            "credential": "sites_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://plausible.io/api/v1/sites?limit=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "sites": [],
                                    "meta": {
                                        "limit": 1,
                                        "before": null,
                                        "after": null
                                    }
                                },
                                "account": null
                            },
                            "action": "list_first_site"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_site",
                        "request": "GET /sites?limit=1",
                        "summary": "Read the first accessible site domain and timezone with the page metadata."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://plausible.io/docs/sites-api"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://plausible.io/docs/sites-api"
                ],
                "quote": "Bearer Token method"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.plausible_owner_sites_page",
                "detail": "Verify the first-page receipt with the owner's team key. The site records are data resources, and the check does not use one as an account identity."
            }
        ]
    }
};
