export default {
    "format": 1,
    "id": "etsy",
    "name": "Etsy",
    "reference": {
        "domain": "etsy.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "application_key": {
                "type": "secret",
                "label": "Etsy application key (keystring:shared_secret)",
                "permissions": "Use the keystring and shared secret of the app you want to check. No user OAuth scopes are needed for application ping.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Application key (keystring:shared_secret)",
                        "secret": true,
                        "help": "Join the keystring and shared secret from the same app on Etsy's Your Apps page with a colon."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.etsy.com/documentation/reference/#operation/ping",
                "base_url": "https://openapi.etsy.com",
                "accepts": [
                    {
                        "credential": "application_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "application_key",
                            "credential_values": {
                                "token": "fixture-key:fixture-secret"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://openapi.etsy.com/v3/application/openapi-ping"
                            },
                            "auth_headers": {
                                "X-Api-Key": "fixture-key:fixture-secret"
                            },
                            "response": {
                                "body": {
                                    "application_id": 123
                                },
                                "account": null
                            },
                            "denied_status": 403
                        }
                    ],
                    "request": "GET /v3/application/openapi-ping",
                    "response_fields": [
                        "application_id"
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.etsy.com/openapi/generated/oas/3.0.0.json"
                ],
                "quote": "A confirmation that the current application has access to the Open API"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.etsy.com/documentation/essentials/requests/",
                    "https://www.etsy.com/openapi/generated/oas/3.0.0.json"
                ],
                "quote": "Every request to a v3 API endpoint must include this data in the format"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.etsy_owner_application_key",
                "detail": "Verify the ping with an issued Etsy app key. The edge rejects anonymous requests with HTTP 403. The documented application ID is int64, so the receipt checks its presence without projecting it into a string."
            }
        ]
    }
};
