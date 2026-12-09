export default {
    "format": 1,
    "id": "vanta",
    "name": "Vanta",
    "reference": {
        "domain": "vanta.com",
        "categories": [
            "infrastructure",
            "monitoring"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Vanta region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.vanta.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.eu.vanta.com"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "api.aus.vanta.com"
                        }
                    },
                    {
                        "value": "gov",
                        "label": "Government cloud",
                        "hosts": {
                            "api": "api.vanta-gov.com"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Vanta OAuth access token",
                "permissions": "Use an access token with read access to controls in the selected regional account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.vanta.com/api-reference/controls/list-controls",
                "base_url": "https://{region.api}/v1",
                "headers": {
                    "Accept": "application/json"
                },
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
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "region": "eu"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.eu.vanta.com/v1/controls?pageSize=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "results": {
                                        "data": [],
                                        "pageInfo": {
                                            "hasNextPage": false
                                        },
                                        "totalCount": 0
                                    }
                                },
                                "account": null
                            },
                            "action": "list_first_control"
                        }
                    ],
                    "request": "GET /controls?pageSize=1",
                    "expect": {
                        "results.pageInfo.hasNextPage": [
                            false,
                            true
                        ]
                    },
                    "response_fields": [
                        "results.data",
                        "results.totalCount"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_control",
                        "request": "GET /controls?pageSize=1",
                        "response_media_type": "application/json",
                        "summary": "Read the first page of at most one Vanta control."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.vanta.com/api-reference/controls/list-controls",
                    "https://help.vanta.com/en/articles/17313951-vanta-cli-overview"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vanta_owner_control_receipt",
                "detail": "Verify the bounded response with a read-only token for the owner's Vanta region."
            }
        ]
    }
};
