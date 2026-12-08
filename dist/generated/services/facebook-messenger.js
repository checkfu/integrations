export default {
    "format": 1,
    "id": "facebook-messenger",
    "name": "Facebook Messenger",
    "reference": {
        "domain": "facebook.com",
        "categories": [
            "messaging"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.facebook.com",
                "accepts": [
                    {
                        "credential": "page_access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "actions": [
                    {
                        "name": "send_message",
                        "request": "POST /v27.0/me/messages",
                        "summary": "Sends a message from the Page to a person, by the Page-scoped ID they wrote from.",
                        "input": {
                            "recipient": {
                                "type": "object",
                                "required": true,
                                "description": "Who the message is for: {\"id\": \"<PSID>\"}, the Page-scoped ID of the person."
                            },
                            "messaging_type": {
                                "type": "string",
                                "required": true,
                                "description": "RESPONSE for a response to a received message; the page also names updates and tagged messages."
                            },
                            "message": {
                                "type": "object",
                                "required": true,
                                "description": "The message, such as {\"text\": \"Hello, world!\"}."
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /v27.0/me",
                    "account": "{name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "app_secret"
                    }
                ],
                "requires": "A Meta app with the Messenger product, subscribed to the Page's messages field (a POST to the Page's subscribed_apps edge with the Page access token), and set to Live to receive notifications for people other than the app's own roles.",
                "setup": [
                    "Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.",
                    "In the App Dashboard, go to Products, Messenger, Settings, and enter this address in the Callback URL field: {events_url}",
                    "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.",
                    "Subscribe the Page to the messages field."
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
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Hub-Signature-256",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.entry.*.messaging",
                "type_from_key": {
                    "in": "event",
                    "keys": [
                        "message"
                    ]
                },
                "event_id": "{event.message.mid}",
                "occurred_at": {
                    "value": "{event.timestamp}",
                    "unit": "ms"
                },
                "types": [
                    {
                        "type": "message",
                        "summary": "A person sent the Page a message."
                    }
                ],
                "by_hand": true
            },
            "channel": {
                "route": "{body.recipient.id}",
                "messages": [
                    {
                        "event": "message",
                        "kind": "direct",
                        "space": "{body.sender.id}",
                        "id": "{body.message.mid}",
                        "sender": "{body.sender.id}",
                        "text": "{body.message.text}",
                        "skip_if": [
                            "{body.message.is_echo}"
                        ]
                    }
                ],
                "reply": {
                    "credential": "page_access_token",
                    "request": "POST /v27.0/{address.route}/messages",
                    "body": {
                        "recipient": {
                            "id": "{address.space}"
                        },
                        "messaging_type": "RESPONSE",
                        "message": {
                            "text": "{text}"
                        }
                    },
                    "id": "{body.message_id}"
                }
            }
        },
        "credentials": {
            "page_access_token": {
                "type": "secret",
                "label": "Page access token",
                "permissions": "Sends and reads messages as one Facebook Page, with the pages_messaging permission, and reads what the token's other permissions allow for that Page. It does not act as any person.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Page access token",
                        "secret": true,
                        "help": "A Page access token requested from the Page sending the messages, for an app with the pages_messaging permission. Meta's Pages API gets one from /me/accounts once the Page's admin has given your app access. Page access tokens have an expiration time."
                    }
                ]
            },
            "app_secret": {
                "type": "secret",
                "label": "App secret",
                "permissions": "Proves a webhook came from Meta. Grants no access to the Page.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "App secret",
                        "secret": true,
                        "help": "The App Secret of your Meta app, from the Meta App Dashboard. Meta signs every webhook notification with it."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages",
                    "https://developers.facebook.com/documentation/pages-api/overview",
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages",
                    "https://developers.facebook.com/docs/graph-api/overview/",
                    "https://developers.facebook.com/docs/graph-api/reference/page/",
                    "https://developers.facebook.com/documentation/facebook-login/guides/access-tokens"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks",
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks/webhook-events/messages"
                ]
            },
            "channel": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks/webhook-events/messages",
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks/webhook-events/message-echoes",
                    "https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages"
                ]
            }
        }
    }
};
