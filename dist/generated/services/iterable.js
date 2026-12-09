export default {
    "format": 1,
    "id": "iterable",
    "name": "Iterable",
    "reference": {
        "domain": "iterable.com",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Iterable project region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US data center",
                        "hosts": {
                            "api": "api.iterable.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European data center",
                        "hosts": {
                            "api": "api.eu.iterable.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "read_key": {
                "type": "secret",
                "label": "Iterable read-only project key",
                "permissions": "Use a read-only server key belonging to this project and its selected data center.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Read-only API key",
                        "secret": true,
                        "help": "In the selected Iterable project, open Integrations, then API Keys, and create a Read-only key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}",
                "accepts": [
                    {
                        "credential": "read_key",
                        "send": {
                            "header": "Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/channels",
                    "response_fields": [
                        "channels"
                    ],
                    "examples": [
                        {
                            "credential": "read_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "region": "eu"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.eu.iterable.com/api/channels"
                            },
                            "auth_headers": {
                                "Api-Key": "fixture"
                            },
                            "action": "list_channels",
                            "response": {
                                "body": {
                                    "channels": []
                                },
                                "account": null
                            },
                            "rejected_settings": [
                                {
                                    "setting": "region",
                                    "value": "other.example"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_channels",
                        "request": "GET /api/channels",
                        "summary": "List the project channel IDs, names, types and delivery media."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://api.iterable.com/api-docs",
                    "https://support.iterable.com/hc/en-us/articles/204780579-Iterable-API-Endpoints-and-Sample-Payloads"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://support.iterable.com/hc/en-us/articles/360043464871-API-Keys",
                    "https://support.iterable.com/hc/en-us/articles/17572750887444-Iterable-s-European-Data-Center-EDC"
                ],
                "quote": "the API key must be provided as an HTTP request header"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.iterable_owner_channel_read",
                "detail": "Verify an owner-issued read-only key against the channels response in its own region."
            }
        ]
    }
};
