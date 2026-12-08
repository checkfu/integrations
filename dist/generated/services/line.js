export default {
    "format": 1,
    "id": "line",
    "name": "LINE",
    "surfaces": {
        "webhook": {
            "setup": "import"
        },
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 5000,
            "replyCharacterUnit": "utf16"
        }
    },
    "reference": {
        "domain": "line.biz",
        "categories": [
            "messaging"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.line.me",
                "accepts": [
                    {
                        "credential": "channel_access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "actions": [
                    {
                        "name": "push_message",
                        "request": "POST /v2/bot/message/push",
                        "summary": "Sends messages to a user, group chat or multi-person chat, by its ID, at any time.",
                        "input": {
                            "to": {
                                "type": "string",
                                "required": true,
                                "description": "The ID of the user, group chat or multi-person chat to send to."
                            },
                            "messages": {
                                "type": "array",
                                "required": true,
                                "description": "Message objects, such as {\"type\": \"text\", \"text\": \"Hello\"}; up to five in one request."
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/bot/info"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "channel_secret"
                    }
                ],
                "requires": "A Messaging API channel in the LINE Developers Console, with Use webhook turned on.",
                "setup": [
                    "Copy the channel secret from the channel's Basic settings tab into the box below and connect.",
                    "On the channel's Messaging API tab, enter this as the Webhook URL: {events_url}",
                    "Turn on Use webhook, and choose Verify. LINE's check is an empty list of events, which is answered for you."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "x-line-signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Published signature for an empty webhook confirmation",
                        "source": "https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/#signature-verification-procedure",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "8c570fa6dd201bb328f1c1eac23a96d8",
                        "headers": {
                            "x-line-signature": "GhRKmvmHys4Pi8DxkF4+EayaH0OqtJtaZxgTD9fMDLs="
                        },
                        "body": "{\"destination\":\"U8e742f61d673b39c7fff3cecb7536ef0\",\"events\":[]}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": "U8e742f61d673b39c7fff3cecb7536ef0",
                            "events": []
                        }
                    }
                ],
                "batch": "body.events",
                "event_type": "{event.type}",
                "event_id": "{event.webhookEventId}",
                "event_account": "{body.destination}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "occurred_at": {
                    "value": "{event.timestamp}",
                    "unit": "ms"
                },
                "types": [
                    {
                        "type": "message",
                        "summary": "A user, group chat or multi-person chat sent the account a message."
                    }
                ]
            },
            "channel": {
                "private_conversation_check": {
                    "proof": "signature",
                    "identity": {
                        "id": "userId",
                        "when": {}
                    },
                    "conversation": {
                        "path": "/v2/bot/profile",
                        "append_address": true,
                        "id": "userId",
                        "when": {}
                    }
                },
                "messages": [
                    {
                        "event": "message",
                        "kind": "direct",
                        "when": {
                            "{body.source.type}": "user",
                            "{body.message.type}": "text",
                            "{body.mode}": "active"
                        },
                        "space": "{body.source.userId}",
                        "id": "{body.message.id}",
                        "sender": "{body.source.userId}",
                        "text": "{body.message.text}"
                    },
                    {
                        "event": "message",
                        "kind": "shared",
                        "when": {
                            "{body.source.type}": "group",
                            "{body.message.type}": "text",
                            "{body.mode}": "active"
                        },
                        "space": "{body.source.groupId}",
                        "id": "{body.message.id}",
                        "sender": "{body.source.userId}",
                        "text": "{body.message.text}"
                    },
                    {
                        "event": "message",
                        "kind": "shared",
                        "when": {
                            "{body.source.type}": "room",
                            "{body.message.type}": "text",
                            "{body.mode}": "active"
                        },
                        "space": "{body.source.roomId}",
                        "id": "{body.message.id}",
                        "sender": "{body.source.userId}",
                        "text": "{body.message.text}"
                    }
                ],
                "reply": {
                    "credential": "channel_access_token",
                    "request": "POST /v2/bot/message/push",
                    "body": {
                        "to": "{address.space}",
                        "messages": [
                            {
                                "type": "text",
                                "text": "{text}"
                            }
                        ]
                    },
                    "error": "{body.message}"
                }
            }
        },
        "credentials": {
            "channel_access_token": {
                "type": "secret",
                "label": "Channel access token",
                "permissions": "Sends messages as the LINE Official Account of one Messaging API channel, to the users, group chats and multi-person chats it is in, and reads what that channel's API allows. It does not act as any person.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Channel access token (long-lived)",
                        "secret": true,
                        "help": "In the LINE Developers Console, open your Messaging API channel, then the Messaging API tab, and issue a long-lived channel access token. Long-lived tokens do not expire; the other kinds (v2.1, short-lived and stateless) do, and are not handled here."
                    }
                ]
            },
            "channel_secret": {
                "type": "secret",
                "label": "Channel secret",
                "permissions": "Proves a webhook came from LINE. Grants no access to the channel.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Channel secret",
                        "secret": true,
                        "help": "On the channel's Basic settings tab in the LINE Developers Console. Getting it needs Admin privileges for the channel."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.line.biz/en/docs/basics/channel-access-token/",
                    "https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.line.biz/en/docs/messaging-api/sending-messages/",
                    "https://developers.line.biz/en/reference/messaging-api/",
                    "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/",
                    "https://developers.line.biz/en/reference/messaging-api/",
                    "https://developers.line.biz/en/docs/messaging-api/receiving-messages/",
                    "https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml",
                    "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml"
                ]
            },
            "channel": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.line.biz/en/reference/messaging-api/",
                    "https://developers.line.biz/en/docs/messaging-api/sending-messages/",
                    "https://developers.line.biz/en/docs/messaging-api/text-character-count/",
                    "https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml",
                    "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml"
                ]
            }
        }
    }
};
