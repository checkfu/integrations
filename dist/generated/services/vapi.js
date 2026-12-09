export default {
    "format": 1,
    "id": "vapi",
    "name": "Vapi",
    "reference": {
        "domain": "vapi.ai",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "assistant_id",
                "label": "Vapi assistant ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "help": "Copy the assistant ID from the Vapi Dashboard."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Vapi private API key",
                "permissions": "Use a server-side key for the selected assistant's organization. The action reads that assistant's configuration.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.vapi.ai/api-reference/assistants/get",
                "base_url": "https://api.vapi.ai",
                "headers": {
                    "Accept": "application/json"
                },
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
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "assistant_id": "00000000-0000-4000-8000-000000000000"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.vapi.ai/assistant/00000000-0000-4000-8000-000000000000"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "00000000-0000-4000-8000-000000000000",
                                    "orgId": "fixture-organization"
                                },
                                "account": "fixture-organization"
                            },
                            "action": "get_assistant"
                        }
                    ],
                    "request": "GET /assistant/{assistant_id}",
                    "response_fields": [
                        "id"
                    ],
                    "account": "{orgId}"
                },
                "actions": [
                    {
                        "name": "get_assistant",
                        "request": "GET /assistant/{assistant_id}",
                        "response_media_type": "application/json",
                        "summary": "Read the configuration of the selected assistant."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.vapi.ai/api-reference/assistants/get"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vapi_owner_assistant_receipt",
                "detail": "Verify the assistant and organization IDs with a private API key for the authorized organization."
            }
        ]
    }
};
