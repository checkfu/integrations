export default {
    "format": 1,
    "id": "pendo",
    "name": "Pendo",
    "reference": {
        "domain": "pendo.io",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Pendo environment",
                "help": "Choose the hostname you use to sign in to the Pendo subscription.",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "app.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "app.eu.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "us1",
                        "label": "US1",
                        "hosts": {
                            "api": "us1.app.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "jpn",
                        "label": "Japan",
                        "hosts": {
                            "api": "app.jpn.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "app.au.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "segment_id",
                "label": "Segment ID",
                "placeholder": "fixture-segment",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Copy the ID of a shared segment from its Pendo URL."
            }
        ],
        "credentials": {
            "integration_key": {
                "type": "secret",
                "label": "Pendo read-only integration key",
                "permissions": "A read-only integration key can read data for all applications in its subscription.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Integration key",
                        "secret": true,
                        "help": "As a subscription admin, go to Settings, Integrations, Integration Keys and create a key with write access disabled."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/api/v1",
                "accepts": [
                    {
                        "credential": "integration_key",
                        "send": {
                            "header": "x-pendo-integration-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /segment/{segment_id}",
                    "response_fields": [
                        "id",
                        "name"
                    ],
                    "examples": [
                        {
                            "credential": "integration_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "region": "eu",
                                "segment_id": "fixture-segment"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://app.eu.pendo.io/api/v1/segment/fixture-segment"
                            },
                            "auth_headers": {
                                "x-pendo-integration-key": "fixture"
                            },
                            "action": "get_segment",
                            "response": {
                                "body": {
                                    "id": "fixture-segment",
                                    "name": "Fixture",
                                    "shared": true
                                },
                                "account": null
                            },
                            "rejected_settings": [
                                {
                                    "setting": "region",
                                    "value": "other.example"
                                },
                                {
                                    "setting": "segment_id",
                                    "value": "../segment"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_segment",
                        "request": "GET /segment/{segment_id}",
                        "summary": "Read the selected Pendo segment and its configuration."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://engageapi.pendo.io/"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://engageapi.pendo.io/",
                    "https://support.pendo.io/hc/en-us/articles/9491198203547-Pendo-integration-keys"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_only_key_receipt",
                "detail": "Verify the selected segment with a subscription-admin-issued read-only key at its assigned environment."
            }
        ]
    }
};
