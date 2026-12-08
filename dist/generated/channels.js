export const channels = {
    "discord": {
        "name": "Discord",
        "channel": {
            "protocol": "discord-interactions",
            "apiBaseUrl": "https://discord.com/api/v10",
            "toleranceSeconds": 300,
            "maxReplyCharacters": 2000
        }
    },
    "slack": {
        "name": "Slack",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4000
        },
        "surface": {
            "route": "{body.team_id}",
            "credential_check": {
                "team": "team_id",
                "bot_user": "user_id",
                "required": [
                    "bot_id"
                ],
                "when": {
                    "ok": true
                },
                "when_present": {
                    "enterprise_id": null
                }
            },
            "messages": [
                {
                    "event": "message",
                    "when": {
                        "{body.type}": "event_callback",
                        "{body.event.channel_type}": "im"
                    },
                    "kind": "direct",
                    "space": "{body.event.channel}",
                    "thread": [
                        "{body.event.thread_ts}"
                    ],
                    "id": "{body.event.channel}:{body.event.ts}",
                    "sender": "{body.event.user}",
                    "text": "{body.event.text}",
                    "admission": {
                        "application": "api_app_id",
                        "message": "event.ts",
                        "parent": "event.thread_ts",
                        "account_fields": [
                            "context_team_id"
                        ],
                        "when": {
                            "is_ext_shared_channel": false
                        },
                        "when_present": {
                            "context_enterprise_id": null,
                            "enterprise_id": null,
                            "event.bot_id": null,
                            "event.bot_profile": null,
                            "event.subtype": null
                        },
                        "installation": {
                            "items": "authorizations",
                            "team": "team_id",
                            "bot_user": "user_id",
                            "when": {
                                "is_bot": true,
                                "is_enterprise_install": false
                            },
                            "when_present": {
                                "enterprise_id": null
                            }
                        }
                    },
                    "files": {
                        "items": "event.files",
                        "id": "id",
                        "name": "name",
                        "media_type": "mimetype",
                        "size": "size",
                        "url": [
                            "url_private_download",
                            "url_private"
                        ],
                        "base_url": "https://files.slack.com/files-pri/",
                        "credential": "bot_token",
                        "scopes": [
                            "files:read"
                        ],
                        "when": {
                            "mode": "hosted",
                            "is_external": false
                        },
                        "skip_when": {
                            "filetype": "remote",
                            "file_access": "check_file_info"
                        },
                        "skip_delivery_when": {
                            "is_ext_shared_channel": true
                        }
                    },
                    "skip_if": [
                        "{body.event.bot_id}",
                        "{body.event.subtype}"
                    ]
                },
                {
                    "event": "app_mention",
                    "when": {
                        "{body.type}": "event_callback"
                    },
                    "kind": "shared",
                    "space": "{body.event.channel}",
                    "thread": [
                        "{body.event.thread_ts}",
                        "{body.event.ts}"
                    ],
                    "id": "{body.event.channel}:{body.event.ts}",
                    "sender": "{body.event.user}",
                    "text": "{body.event.text}",
                    "skip_if": [
                        "{body.event.bot_id}"
                    ]
                }
            ],
            "reply": {
                "credential": "bot_token",
                "request": "POST /api/chat.postMessage",
                "body": {
                    "channel": "{address.space}",
                    "thread_ts": "{address.thread}",
                    "text": "{text}",
                    "mrkdwn": false,
                    "unfurl_links": false,
                    "unfurl_media": false
                },
                "expect": {
                    "ok": true
                },
                "id": "{body.ts}",
                "error": "{body.error}"
            }
        }
    },
    "telegram": {
        "name": "Telegram",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4096
        },
        "surface": {
            "private_conversation_check": {
                "identity": {
                    "id": "result.id",
                    "when": {
                        "ok": true,
                        "result.is_bot": true
                    }
                },
                "conversation": {
                    "path": "/getChat",
                    "parameter": "chat_id",
                    "id": "result.id",
                    "when": {
                        "ok": true,
                        "result.type": "private"
                    }
                }
            },
            "messages": [
                {
                    "event": "message",
                    "when": {
                        "{body.message.chat.type}": "private"
                    },
                    "kind": "direct",
                    "space": "{body.message.chat.id}",
                    "thread": [
                        "{body.message.message_thread_id}"
                    ],
                    "id": "{body.message.chat.id}:{body.message.message_id}",
                    "sender": "{body.message.from.id}",
                    "text": "{body.message.text}"
                },
                {
                    "event": "message",
                    "kind": "shared",
                    "space": "{body.message.chat.id}",
                    "thread": [
                        "{body.message.message_thread_id}"
                    ],
                    "id": "{body.message.chat.id}:{body.message.message_id}",
                    "sender": "{body.message.from.id}",
                    "text": "{body.message.text}"
                }
            ],
            "reply": {
                "credential": "bot_token",
                "request": "POST /sendMessage",
                "body": {
                    "chat_id": "{address.space}",
                    "message_thread_id": "{address.thread}",
                    "text": "{text}"
                },
                "expect": {
                    "ok": true
                },
                "id": "{body.result.message_id}",
                "error": "{body.description}"
            },
            "typing": {
                "credential": "bot_token",
                "request": "POST /sendChatAction",
                "body": {
                    "chat_id": "{address.space}",
                    "message_thread_id": "{address.thread}",
                    "action": "typing"
                },
                "expect": {
                    "ok": true,
                    "result": true
                }
            }
        }
    }
};
