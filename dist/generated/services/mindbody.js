export default {
    "format": 1,
    "id": "mindbody",
    "name": "Mindbody",
    "reference": {
        "domain": "mindbodyonline.com",
        "categories": [
            "scheduling",
            "commerce"
        ],
        "settings": [
            {
                "id": "subscription_id",
                "label": "Webhook subscription ID",
                "placeholder": "0b2f2a18-5003-4d4e-a793-d16c95f72496",
                "pattern": "^[A-Fa-f0-9]{8}-(?:[A-Fa-f0-9]{4}-){3}[A-Fa-f0-9]{12}$",
                "help": "Enter the identifier of a subscription already created by this developer account."
            },
            {
                "id": "application_name",
                "label": "Application name",
                "placeholder": "Example App",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9 ._/-]{0,79}$",
                "help": "Enter the application name registered in the Mindbody developer portal."
            }
        ],
        "credentials": {
            "developer_key": {
                "type": "secret",
                "label": "Mindbody developer API key",
                "permissions": "Live access requires Mindbody approval and activation with an authorized business.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy a key from API Credentials in the Mindbody developer portal."
                    }
                ]
            },
            "message_signature_key": {
                "type": "secret",
                "label": "Webhook message signature key",
                "permissions": "Verifies requests sent for the subscription that issued the key.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Message signature key",
                        "secret": true,
                        "help": "Save the messageSignatureKey returned when the subscription is created."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://mb-api.mindbodyonline.com/push/api/v1",
                "headers": {
                    "User-Agent": "{application_name}"
                },
                "accepts": [
                    {
                        "credential": "developer_key",
                        "send": {
                            "header": "API-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /subscriptions/{subscription_id}",
                    "response_fields": [
                        "subscriptionId",
                        "status"
                    ],
                    "examples": [
                        {
                            "credential": "developer_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "settings": {
                                "subscription_id": "0b2f2a18-5003-4d4e-a793-d16c95f72496",
                                "application_name": "Example App"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://mb-api.mindbodyonline.com/push/api/v1/subscriptions/0b2f2a18-5003-4d4e-a793-d16c95f72496",
                                "headers": {
                                    "User-Agent": "Example App"
                                }
                            },
                            "auth_headers": {
                                "API-Key": "fixture"
                            },
                            "action": "get_subscription",
                            "response": {
                                "body": {
                                    "subscriptionId": "0b2f2a18-5003-4d4e-a793-d16c95f72496",
                                    "status": "PendingActivation"
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "errors": [
                                        {
                                            "errorType": "resourceNotFound"
                                        }
                                    ]
                                }
                            ],
                            "rejected_settings": [
                                {
                                    "setting": "subscription_id",
                                    "value": "../subscriptions"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_subscription",
                        "request": "GET /subscriptions/{subscription_id}",
                        "summary": "Read the status and configuration for the selected webhook subscription."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "message_signature_key"
                    }
                ],
                "requires": "An approved developer account with a business connection and an active subscription.",
                "setup": [
                    "Create a subscription targeting {events_url} using the Webhooks API.",
                    "Save the messageSignatureKey from creation, then activate the subscription."
                ],
                "handshake": {
                    "when": {
                        "method": "HEAD"
                    },
                    "respond": {
                        "status": 200
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-Mindbody-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.eventId}",
                "event_id": "{body.messageId}",
                "occurred_at": {
                    "value": "{body.eventInstanceOriginationDateTime}",
                    "unit": "iso"
                },
                "deliveries_repeat": true,
                "types": [
                    {
                        "type": "site.created",
                        "summary": "A business was created."
                    },
                    {
                        "type": "site.updated",
                        "summary": "A business changed."
                    },
                    {
                        "type": "location.created",
                        "summary": "A business location was added."
                    },
                    {
                        "type": "location.updated",
                        "summary": "A business location changed."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.mindbodyonline.com/WebhooksDocumentation"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.mindbodyonline.com/WebhooksDocumentation"
                ],
                "quote": "computedHash = $\"sha256={Convert.ToBase64String(hash)}\";"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_subscription_receipt",
                "detail": "Verify the bounded read with an approved developer key for an owner-managed subscription."
            },
            {
                "surface": "events",
                "needs": "events.owner_activation_and_signed_delivery",
                "detail": "Verify the signed delivery and the create, signature key custody, separate activation, and deletion lifecycle against an owner-approved subscription."
            }
        ]
    }
};
