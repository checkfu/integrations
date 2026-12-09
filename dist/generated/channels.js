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
    "facebook-messenger": {
        "name": "Facebook Messenger",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 2000,
            "replyCharacterUnit": "utf16"
        },
        "surface": {
            "private_conversation_check": {
                "proof": "signature",
                "identity": {
                    "id": "id",
                    "when": {}
                },
                "conversation": {
                    "path": "/v27.0",
                    "append_address": true,
                    "query": {
                        "fields": "id"
                    },
                    "id": "id",
                    "when": {}
                }
            },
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
                "request": "POST /v27.0/me/messages",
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
    "github": {
        "name": "GitHub",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4000
        },
        "surface": {
            "route": "{body.repository.node_id}",
            "shared_conversation": {
                "organization": "data.node.repository.id",
                "viewer": "data.viewer.id",
                "space": "data.node.id",
                "check": {
                    "credential": "token",
                    "request": "POST /graphql",
                    "static_body": {
                        "query": "query($subject: ID!) { viewer { id } node(id: $subject) { id ... on Issue { repository { id } } ... on PullRequest { repository { id } } } }"
                    },
                    "body": {
                        "variables": {
                            "subject": "{address.space}"
                        }
                    }
                }
            },
            "messages": [
                {
                    "event": "issue_comment.created",
                    "kind": "shared",
                    "when": {
                        "{body.sender.type}": "User"
                    },
                    "id": "{body.comment.node_id}",
                    "space": "{body.issue.node_id}",
                    "sender": "{body.sender.node_id}",
                    "text": "{body.comment.body}"
                }
            ],
            "reply": {
                "credential": "token",
                "request": "POST /graphql",
                "static_body": {
                    "query": "mutation($input: AddCommentInput!) { addComment(input: $input) { commentEdge { node { id } } } }"
                },
                "body": {
                    "variables": {
                        "input": {
                            "subjectId": "{address.space}",
                            "body": "{text}"
                        }
                    }
                },
                "id": "{body.data.addComment.commentEdge.node.id}"
            }
        }
    },
    "line": {
        "name": "LINE",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 5000,
            "replyCharacterUnit": "utf16"
        },
        "surface": {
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
    "linear": {
        "name": "Linear",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4000
        },
        "surface": {
            "shared_conversation": {
                "organization": "data.organization.id",
                "viewer": "data.viewer.id",
                "space": "data.issue.id",
                "check": {
                    "credential": "api_key",
                    "request": "POST /graphql",
                    "static_body": {
                        "query": "query($issue: String!) { viewer { id } organization { id } issue(id: $issue) { id } }"
                    },
                    "body": {
                        "variables": {
                            "issue": "{address.space}"
                        }
                    }
                }
            },
            "messages": [
                {
                    "event": "Comment.create",
                    "kind": "shared",
                    "when": {
                        "{body.actor.type}": "user"
                    },
                    "id": "{body.data.id}",
                    "space": "{body.data.issueId}",
                    "sender": "{body.actor.id}",
                    "text": "{body.data.body}"
                }
            ],
            "reply": {
                "credential": "api_key",
                "request": "POST /graphql",
                "static_body": {
                    "query": "mutation($input: CommentCreateInput!) { commentCreate(input: $input) { success comment { id } } }"
                },
                "body": {
                    "variables": {
                        "input": {
                            "issueId": "{address.space}",
                            "body": "{text}"
                        }
                    }
                },
                "expect": {
                    "data.commentCreate.success": true
                },
                "id": "{body.data.commentCreate.comment.id}"
            }
        }
    },
    "linq": {
        "name": "Linq",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 10000
        },
        "surface": {
            "route": "{body.partner_id}",
            "signed_conversation": {
                "request": "GET /chats/{address.space}",
                "response_id": "id",
                "response_when": {
                    "is_group": false
                },
                "retry_seconds": 1800
            },
            "messages": [
                {
                    "event": "message.received",
                    "when": {
                        "{body.webhook_version}": "2026-02-03",
                        "{body.data.direction}": "inbound",
                        "{body.data.chat.is_group}": false
                    },
                    "skip_if": [
                        "{body.data.sender_handle.is_me}"
                    ],
                    "kind": "direct",
                    "space": "{body.data.chat.id}",
                    "sender": "{body.data.sender_handle.id}",
                    "id": "{body.data.id}",
                    "text": {
                        "items": "body.data.parts",
                        "value": "value",
                        "when": {
                            "type": "text"
                        }
                    }
                },
                {
                    "event": "message.received",
                    "when": {
                        "{body.webhook_version}": "2026-02-03",
                        "{body.data.direction}": "inbound",
                        "{body.data.chat.is_group}": true
                    },
                    "skip_if": [
                        "{body.data.sender_handle.is_me}"
                    ],
                    "kind": "shared",
                    "space": "{body.data.chat.id}",
                    "sender": "{body.data.sender_handle.id}",
                    "id": "{body.data.id}",
                    "text": {
                        "items": "body.data.parts",
                        "value": "value",
                        "when": {
                            "type": "text"
                        }
                    }
                }
            ],
            "reply": {
                "credential": "api_key",
                "request": "POST /chats/{address.space}/messages",
                "body": {
                    "message": {
                        "parts": [
                            {
                                "type": "text",
                                "value": "{text}"
                            }
                        ]
                    }
                },
                "id": "{body.message.id}",
                "error": "{body.error.message}"
            }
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
    },
    "whatsapp": {
        "name": "WhatsApp",
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4096
        },
        "surface": {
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
    }
};
