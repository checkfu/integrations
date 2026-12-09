export default {
    "format": 1,
    "id": "marketo",
    "name": "Marketo",
    "reference": {
        "domain": "marketo.com",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "instance_id",
                "label": "Marketo Munchkin ID",
                "pattern": "^[0-9]{3}-[A-Za-z]{3}-[0-9]{3}$",
                "placeholder": "123-ABC-456",
                "help": "Enter the Munchkin ID from the REST Endpoint in Admin, Web Services. Use the ID by itself."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Short-lived Marketo REST access token",
                "permissions": "The custom service's API-only user needs Read-Only Activity permission for the activity type metadata read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Supply the access token from your Marketo custom service's Identity endpoint. It is valid for up to one hour."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{instance_id}.mktorest.com",
                "url": "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/lead-database/activities",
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
                    "request": "GET /rest/v1/activities/types.json",
                    "expect": {
                        "success": true
                    },
                    "response_fields": [
                        "result"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://123-abc-456.mktorest.com/rest/v1/activities/types.json"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "success": true,
                                    "result": [
                                        {
                                            "id": 2,
                                            "name": "Fill Out Form",
                                            "primaryAttribute": {
                                                "name": "Webform ID",
                                                "dataType": "integer"
                                            }
                                        }
                                    ]
                                },
                                "account": null
                            },
                            "settings": {
                                "instance_id": "123-ABC-456"
                            },
                            "refused_responses": [
                                {
                                    "success": false,
                                    "result": [],
                                    "errors": [
                                        {
                                            "code": "601"
                                        }
                                    ]
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "instance_id",
                                    "value": "example.com"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_activity_types",
                        "request": "GET /rest/v1/activities/types.json",
                        "response_media_type": "application/json",
                        "summary": "Read activity type names, IDs and attribute definitions for the Marketo instance."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/authentication",
                    "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/base-url"
                ],
                "quote": "Support for authentication using the access_token query parameter was removed on August 31, 2026."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/lead-database/activities",
                    "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/endpoint-reference"
                ],
                "quote": "/rest/v1/activities/types.json"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/webhooks/webhooks",
                    "https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/administration/additional-integrations/create-a-webhook"
                ],
                "quote": "Use the Call Webhook flow step only in Trigger campaigns."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.marketo_owner_activity_types_and_token_exchange",
                "detail": "Verify the documented success envelope with a Read-Only Activity token from an owner tenant. Only bearer header use is offered. The documented Identity exchange requires query-based client credentials and is outside the guided flow."
            },
            {
                "surface": "events",
                "needs": "events.marketo_campaign_payload_and_sender_proof",
                "detail": "Marketo sends a configured payload and custom headers from a triggered Smart Campaign. The delivery proof and replay key require a vendor-backed fixture."
            }
        ]
    }
};
