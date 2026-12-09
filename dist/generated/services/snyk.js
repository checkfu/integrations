export default {
    "format": 1,
    "id": "snyk",
    "name": "Snyk",
    "reference": {
        "domain": "snyk.io",
        "categories": [
            "ci-cd",
            "monitoring"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Snyk data region",
                "default": "us-01",
                "choices": [
                    {
                        "value": "us-01",
                        "label": "SNYK-US-01",
                        "hosts": {
                            "api": "api.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "us-02",
                        "label": "SNYK-US-02",
                        "hosts": {
                            "api": "api.us.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu-01",
                        "label": "SNYK-EU-01",
                        "hosts": {
                            "api": "api.eu.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au-01",
                        "label": "SNYK-AU-01",
                        "hosts": {
                            "api": "api.au.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Snyk personal API token",
                "permissions": "Acts as the Snyk user that issued the token, within their existing permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Copy the API token from your Snyk Account settings. Select the region hosting that account."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.snyk.io/developer-tools/snyk-api/reference/users",
                "base_url": "https://{region.api}/rest",
                "headers": {
                    "Accept": "application/vnd.api+json"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /self?version=2024-06-10",
                    "account": "{data.id}",
                    "expect": {
                        "data.type": "user"
                    }
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /self?version=2024-06-10",
                        "summary": "Read the currently authenticated user in the selected region.",
                        "response_media_type": "application/vnd.api+json"
                    }
                ]
            }
        },
        "sources": {
            "key": {
                "read": "2026-12-08",
                "from": [
                    "https://github.com/snyk/user-docs/blob/main/developer-tools/snyk-api/authentication-for-api/README.md",
                    "https://docs.snyk.io/snyk-data-and-governance/regional-hosting-and-data-residency"
                ]
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.snyk.io/developer-tools/snyk-api/reference/users.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.snyk_regional_owner_receipt",
                "detail": "Verify a successful identity receipt with a permitted token in its configured region. Private or government instance addresses need their own documented API base."
            }
        ]
    }
};
