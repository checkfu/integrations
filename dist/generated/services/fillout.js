export default {
    "format": 1,
    "id": "fillout",
    "name": "Fillout",
    "reference": {
        "domain": "fillout.com",
        "categories": [
            "forms"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Fillout data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.fillout.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "eu-api.fillout.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "form_id",
                "label": "Form ID",
                "placeholder": "fixture-form",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Use the public identifier of an existing form in this organization."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Fillout organization API key",
                "permissions": "The key covers all workspaces in the organization and also grants access to its Database and Build APIs. Organization admins can copy or regenerate it.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Organization API key",
                        "secret": true,
                        "help": "Open the organization’s Settings, then Developer. Choose Forms API and copy the key. Use the region shown in the API base URL."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/v1/api",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /forms/{form_id}",
                    "response_fields": [
                        "id",
                        "questions"
                    ]
                },
                "actions": [
                    {
                        "name": "get_form_metadata",
                        "request": "GET /forms/{form_id}",
                        "summary": "Read the selected form’s questions and configuration, including calculations, URL parameters, scheduling, payments, and quiz settings when present."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://www.fillout.com/help/fillout-rest-api.md"
                ],
                "quote": "Authorization: Bearer"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.fillout.com/help/api-reference/get-form-metadata.md",
                    "https://www.fillout.com/help/openapi.json"
                ]
            },
            "oauth": {
                "read": "2026-12-08",
                "from": [
                    "https://www.fillout.com/help/oauth-applications.md"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://www.fillout.com/help/openapi.json"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.fillout_owner_form",
                "detail": "Both regional metadata endpoints reject an absent Authorization header. Verify successful access to one selected form with an organization-issued credential and matching data region."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.fillout_owner_client",
                "detail": "A hosted OAuth app requires client registration and its own authorized fixture. The catalog currently offers the organization API key."
            },
            {
                "surface": "events",
                "needs": "events.fillout_delivery_proof",
                "detail": "The API documents creating and deleting a form webhook. An authenticated delivery format and owner registration lifecycle remain unverified."
            }
        ]
    }
};
