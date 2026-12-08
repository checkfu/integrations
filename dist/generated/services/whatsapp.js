export default {
    "format": 1,
    "id": "whatsapp",
    "name": "WhatsApp",
    "surfaces": {
        "webhook": {
            "setup": "import"
        },
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4096
        }
    },
    "reference": {
        "domain": "whatsapp.com",
        "categories": [
            "messaging"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.facebook.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "actions": [
                    {
                        "name": "get_phone_number",
                        "request": "GET /v27.0/{phone_number_id}",
                        "summary": "Gets the business phone number's display number, verified name and quality rating."
                    }
                ],
                "check": {
                    "request": "GET /v27.0/{phone_number_id}",
                    "account": "{verified_name} ({display_phone_number})"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "app_secret"
                    }
                ],
                "requires": "A Meta app with the WhatsApp product, an HTTPS endpoint with a valid TLS certificate (Meta does not support self-signed ones), and, for the messages field, the whatsapp_business_messaging permission. Each Meta app can have one endpoint.",
                "setup": [
                    "Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.",
                    "In the App Dashboard, open WhatsApp, Configuration, and enter this address as the Callback URL: {events_url}",
                    "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.",
                    "Under Webhook fields, subscribe to messages, which carries incoming messages and the statuses of outgoing ones."
                ],
                "handshake": {
                    "when": {
                        "method": "GET",
                        "query": "hub.challenge",
                        "token_query": "hub.verify_token",
                        "values": {
                            "{query.hub.mode}": "subscribe"
                        }
                    },
                    "respond": {
                        "status": 200,
                        "headers": {
                            "Content-Type": "text/plain"
                        },
                        "body": "{query.hub.challenge}"
                    }
                },
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Hub-Signature-256",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.entry.*.changes",
                "event_type": "{event.field}",
                "event_account": "{event.value.metadata.phone_number_id}",
                "examples": [
                    {
                        "name": "Synthetic text payload signed with the documented WhatsApp app-secret formula",
                        "source": "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint#validation",
                        "secret": "fixture-whatsapp-app-key",
                        "at": "2026-12-07T00:00:00Z",
                        "headers": {
                            "X-Hub-Signature-256": "sha256=08d9975081ebcf7095b07dad6f5548cb176bc12045597451d9493f66c2feb2b7"
                        },
                        "body": "{\"object\":\"whatsapp_business_account\",\"entry\":[{\"id\":\"100000000000000\",\"changes\":[{\"field\":\"messages\",\"value\":{\"messaging_product\":\"whatsapp\",\"metadata\":{\"phone_number_id\":\"106540352242922\"},\"messages\":[{\"from_user_id\":\"US.13491208655302741918\",\"id\":\"wamid.fixture-text\",\"timestamp\":\"1796688000\",\"type\":\"text\",\"text\":{\"body\":\"Is the sample in stock?\"}}]}}]}]}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null,
                            "events": [
                                {
                                    "event": "messages",
                                    "id": null,
                                    "account": "106540352242922"
                                }
                            ]
                        }
                    }
                ],
                "types": [
                    {
                        "type": "account_alerts",
                        "summary": "Messaging limit, business profile and Official Business Account status changes."
                    },
                    {
                        "type": "account_review_update",
                        "summary": "Policy review results for a WhatsApp account."
                    },
                    {
                        "type": "account_update",
                        "summary": "Verification, rate eligibility, primary location, policy or terms violations, offboarding, reconnection and deletion changes."
                    },
                    {
                        "type": "automatic_events",
                        "summary": "Detected purchase or lead events from Click to WhatsApp ad chats, if opted in."
                    },
                    {
                        "type": "business_capability_update",
                        "summary": "Hierarchy or portfolio capability changes such as messaging and phone number limits."
                    },
                    {
                        "type": "calls",
                        "summary": "User-initiated and business-initiated call events."
                    },
                    {
                        "type": "history",
                        "summary": "Chat history sync for customers onboarded by a solution provider."
                    },
                    {
                        "type": "message_template_components_update",
                        "summary": "Changes to template components."
                    },
                    {
                        "type": "message_template_quality_update",
                        "summary": "Changes to template quality scores."
                    },
                    {
                        "type": "message_template_status_update",
                        "summary": "Changes to template status."
                    },
                    {
                        "type": "messages",
                        "summary": "Incoming messages and the statuses of outgoing messages."
                    },
                    {
                        "type": "partner_solutions",
                        "summary": "Multi-Partner Solution status changes."
                    },
                    {
                        "type": "payment_configuration_update",
                        "summary": "Payment configuration changes for the Payments API in India and Brazil."
                    },
                    {
                        "type": "phone_number_name_update",
                        "summary": "Display name verification outcomes."
                    },
                    {
                        "type": "phone_number_quality_update",
                        "summary": "Throughput level changes."
                    },
                    {
                        "type": "security",
                        "summary": "Security setting changes for a phone number."
                    },
                    {
                        "type": "smb_app_state_sync",
                        "summary": "Contact sync for WhatsApp Business app users onboarded through a solution provider."
                    },
                    {
                        "type": "smb_message_echoes",
                        "summary": "Messages sent from the WhatsApp Business app or linked devices by onboarded customers."
                    },
                    {
                        "type": "template_category_update",
                        "summary": "Template category changes."
                    },
                    {
                        "type": "user_preferences",
                        "summary": "Changes to a user's marketing message preferences."
                    }
                ]
            },
            "channel": {
                "route": "{body.value.metadata.phone_number_id}",
                "route_format": "digits",
                "signed_conversation": {
                    "identity_setting": "phone_number_id",
                    "response_id": "id",
                    "reply_recipient": "recipient",
                    "retry_seconds": 604800
                },
                "messages": [
                    {
                        "event": "messages",
                        "kind": "direct",
                        "each": "body.value.messages",
                        "when": {
                            "{body.value.messaging_product}": "whatsapp",
                            "{item.type}": "text"
                        },
                        "skip_if": [
                            "{item.group_id}"
                        ],
                        "space": "{item.from_user_id}",
                        "id": "{item.id}",
                        "sender": "{item.from_user_id}",
                        "text": "{item.text.body}"
                    }
                ],
                "reply": {
                    "credential": "access_token",
                    "request": "POST /v27.0/{address.route}/messages",
                    "body": {
                        "messaging_product": "whatsapp",
                        "recipient_type": "individual",
                        "recipient": "{address.space}",
                        "type": "text",
                        "text": {
                            "body": "{text}"
                        }
                    },
                    "id": "{body.messages.0.id}",
                    "error": "{body.error.message}"
                }
            }
        },
        "settings": [
            {
                "id": "phone_number_id",
                "label": "Phone number ID",
                "pattern": "^[0-9]+$",
                "placeholder": "106540352242922",
                "help": "The business phone number's ID, shown in the Meta App Dashboard under WhatsApp, API Setup. It is not the phone number itself."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "System user access token",
                "permissions": "Sends and reads messages, and manages the WhatsApp accounts and phone numbers, that the system user was given access to, with the whatsapp_business_messaging and whatsapp_business_management permissions. It does not act as any person.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In Meta Business Settings, open System Users, create a system user, assign it your app and the WhatsApp account, then choose Generate token with the whatsapp_business_messaging and whatsapp_business_management permissions. A token from the App Dashboard's API Setup page also works, but expires within hours."
                    }
                ]
            },
            "app_secret": {
                "type": "secret",
                "label": "App secret",
                "permissions": "Proves a delivery came from Meta. Grants no access to WhatsApp.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "App secret",
                        "secret": true,
                        "help": "The App Secret of your Meta app, from the Meta App Dashboard. Meta signs every event notification with it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.whatsapp.com/",
                    "https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/about-the-platform"
                ]
            },
            "settings": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/text-messages"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/access-tokens",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes",
                    "https://developers.facebook.com/documentation/development/graph-api/changelog"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/webhooks/getting-started",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages"
                ]
            },
            "channel": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/text-messages",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/groups-messaging",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/whatsapp-business-account-phone-number-api#get-version-phone-number-id",
                    "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint#batching"
                ]
            }
        },
        "gaps": [
            {
                "surface": "channel",
                "needs": "channel.whatsapp_conversation_admission",
                "detail": "A live account and receipt check are pending. The package maps signed text and prepares replies. Host admission needs a scoped sender binding and a vendor-compatible private recipient check."
            },
            {
                "surface": "channel",
                "needs": "channel.whatsapp_media",
                "detail": "Signed media identifiers need a separately scoped retrieval and content check."
            }
        ]
    }
};
