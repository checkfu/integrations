// Generated from catalog/services/ by bun run generate.
import type { ChannelDefinition } from "../channels.js"

export const channels = {
  "agentmail": {
    "name": "AgentMail",
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 16384
    },
    "surface": {
      "route": "{body.message.inbox_id}",
      "messages": [
        {
          "event": "message.received",
          "kind": "direct",
          "space": "{body.message.thread_id}",
          "thread": [
            "{body.message.message_id}"
          ],
          "id": "{body.message.message_id}",
          "sender": "{body.message.from}",
          "text": "{body.message.text}"
        }
      ],
      "reply": {
        "credential": "api_key",
        "encoded_path": true,
        "request": "POST /inboxes/{address.route}/messages/{address.thread}/reply",
        "body": {
          "text": "{text}"
        },
        "id": "{body.message_id}"
      }
    }
  },
  "discord": {
    "name": "Discord",
    "channel": {
      "protocol": "discord-interactions",
      "apiBaseUrl": "https://discord.com/api/v10",
      "toleranceSeconds": 300,
      "maxReplyCharacters": 2000
    },
    "surface": {
      "route": "{body.application_id}",
      "messages": [
        {
          "event": "2",
          "when": {
            "{body.context}": "0"
          },
          "kind": "shared",
          "space": "{body.channel_id}",
          "thread": [
            "{body.token}"
          ],
          "id": "{body.id}",
          "sender": "{body.member.user.id}",
          "text": "{body.data.options.0.value}",
          "respond": {
            "status": 200,
            "headers": {
              "Content-Type": "application/json"
            },
            "body": "{\"type\":5}"
          }
        },
        {
          "event": "2",
          "when": {
            "{body.context}": "1"
          },
          "kind": "direct",
          "space": "{body.channel_id}",
          "thread": [
            "{body.token}"
          ],
          "id": "{body.id}",
          "sender": "{body.user.id}",
          "text": "{body.data.options.0.value}",
          "respond": {
            "status": 200,
            "headers": {
              "Content-Type": "application/json"
            },
            "body": "{\"type\":5}"
          }
        },
        {
          "event": "2",
          "when": {
            "{body.context}": "2"
          },
          "kind": "shared",
          "space": "{body.channel_id}",
          "thread": [
            "{body.token}"
          ],
          "id": "{body.id}",
          "sender": "{body.user.id}",
          "text": "{body.data.options.0.value}",
          "respond": {
            "status": 200,
            "headers": {
              "Content-Type": "application/json"
            },
            "body": "{\"type\":5}"
          }
        }
      ],
      "reply": {
        "credential": "bot_token",
        "request": "PATCH /api/v10/webhooks/{address.route}/{address.thread}/messages/@original",
        "body": {
          "content": "{text}"
        },
        "id": "{body.id}",
        "error": "{body.message}"
      },
      "actions": {
        "max_actions": 5,
        "max_label": 80,
        "max_id": 100,
        "post": {
          "credential": "bot_token",
          "request": "POST /api/v10/webhooks/{address.route}/{address.thread}",
          "query": {
            "wait": "true"
          },
          "body": {
            "content": "{text}",
            "components": [
              {
                "type": 1,
                "components": "{actions}"
              }
            ]
          },
          "static_body": {
            "allowed_mentions": {
              "parse": []
            }
          },
          "button": {
            "type": 2,
            "label": "{action.label}",
            "custom_id": "{action.id}"
          },
          "styles": {
            "default": {
              "style": 2
            },
            "primary": {
              "style": 1
            },
            "danger": {
              "style": 4
            }
          },
          "id": "{body.id}",
          "error": "{body.message}"
        },
        "update": {
          "credential": "bot_token",
          "request": "PATCH /api/v10/webhooks/{address.route}/{address.thread}/messages/@original",
          "body": {
            "content": "{text}"
          },
          "static_body": {
            "components": [],
            "allowed_mentions": {
              "parse": []
            }
          },
          "id": "{body.id}",
          "error": "{body.message}"
        },
        "receive": [
          {
            "event": "3",
            "when": {
              "{body.context}": "0",
              "{body.data.component_type}": "2"
            },
            "kind": "shared",
            "space": "{body.channel_id}",
            "thread": [
              "{body.token}"
            ],
            "id": "{body.id}",
            "sender": "{body.member.user.id}",
            "action": "{body.data.custom_id}",
            "message": "{body.message.id}",
            "acknowledge": {
              "type": 6
            }
          },
          {
            "event": "3",
            "when": {
              "{body.context}": "1",
              "{body.data.component_type}": "2"
            },
            "kind": "direct",
            "space": "{body.channel_id}",
            "thread": [
              "{body.token}"
            ],
            "id": "{body.id}",
            "sender": "{body.user.id}",
            "action": "{body.data.custom_id}",
            "message": "{body.message.id}",
            "acknowledge": {
              "type": 6
            }
          },
          {
            "event": "3",
            "when": {
              "{body.context}": "2",
              "{body.data.component_type}": "2"
            },
            "kind": "shared",
            "space": "{body.channel_id}",
            "thread": [
              "{body.token}"
            ],
            "id": "{body.id}",
            "sender": "{body.user.id}",
            "action": "{body.data.custom_id}",
            "message": "{body.message.id}",
            "acknowledge": {
              "type": 6
            }
          }
        ]
      }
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
      },
      "actions": {
        "max_actions": 3,
        "max_label": 20,
        "max_id": 1000,
        "max_text": 640,
        "post": {
          "credential": "page_access_token",
          "request": "POST /v27.0/me/messages",
          "body": {
            "recipient": {
              "id": "{address.space}"
            },
            "message": {
              "attachment": {
                "type": "template",
                "payload": {
                  "template_type": "button",
                  "text": "{text}",
                  "buttons": "{actions}"
                }
              }
            }
          },
          "static_body": {
            "messaging_type": "RESPONSE"
          },
          "button": {
            "type": "postback",
            "title": "{action.label}",
            "payload": "{action.id}"
          },
          "id": "{body.message_id}",
          "error": "{body.error.message}"
        },
        "receive": [
          {
            "event": "postback",
            "kind": "direct",
            "space": "{body.sender.id}",
            "id": "{body.sender.id}:{body.timestamp}",
            "sender": "{body.sender.id}",
            "action": "{body.postback.payload}"
          }
        ]
      },
      "typing": {
        "credential": "page_access_token",
        "request": "POST /v27.0/me/messages",
        "body": {
          "recipient": {
            "id": "{address.space}"
          },
          "sender_action": "typing_on"
        }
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
  "google-chat": {
    "name": "Google Chat",
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 4000
    },
    "surface": {
      "messages": [
        {
          "event": "MESSAGE",
          "when": {
            "{body.space.singleUserBotDm}": true
          },
          "skip_when": [
            {
              "{body.message.sender.type}": "BOT"
            }
          ],
          "kind": "direct",
          "space": "{body.space.name}",
          "space_prefix": "spaces/",
          "id": "{body.message.name}",
          "sender": "{body.message.sender.name}",
          "text": "{body.message.text}",
          "thread": [
            "{body.message.thread.name}"
          ]
        }
      ],
      "reply": {
        "credential": "service_account",
        "request": "POST /v1/spaces/{address.space}/messages",
        "query": {
          "messageReplyOption": "REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD"
        },
        "body": {
          "text": "{text}",
          "thread": {
            "name": "{address.thread}"
          }
        },
        "id": "{body.name}",
        "error": "{body.error.message}"
      },
      "actions": {
        "max_actions": 6,
        "max_label": 80,
        "max_id": 255,
        "post": {
          "credential": "service_account",
          "request": "POST /v1/spaces/{address.space}/messages",
          "query": {
            "messageReplyOption": "REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD"
          },
          "body": {
            "text": "{text}",
            "thread": {
              "name": "{address.thread}"
            },
            "cardsV2": [
              {
                "cardId": "actions",
                "card": {
                  "sections": [
                    {
                      "widgets": [
                        {
                          "buttonList": {
                            "buttons": "{actions}"
                          }
                        }
                      ]
                    }
                  ]
                }
              }
            ]
          },
          "button": {
            "text": "{action.label}",
            "onClick": {
              "action": {
                "function": "action",
                "parameters": [
                  {
                    "key": "id",
                    "value": "{action.id}"
                  }
                ]
              }
            }
          },
          "styles": {
            "primary": {
              "type": "FILLED"
            },
            "danger": {
              "type": "FILLED",
              "color": {
                "red": 0.8,
                "green": 0.1,
                "blue": 0.1,
                "alpha": 1
              }
            }
          },
          "id": "{body.name}",
          "id_after": "/messages/",
          "error": "{body.error.message}"
        },
        "update": {
          "credential": "service_account",
          "request": "PATCH /v1/spaces/{address.space}/messages/{message}",
          "query": {
            "updateMask": "text,cardsV2"
          },
          "body": {
            "text": "{text}"
          },
          "static_body": {
            "cardsV2": []
          },
          "error": "{body.error.message}"
        },
        "receive": [
          {
            "event": "CARD_CLICKED",
            "when": {
              "{body.space.singleUserBotDm}": true,
              "{body.common.invokedFunction}": "action"
            },
            "kind": "direct",
            "space": "{body.space.name}",
            "space_prefix": "spaces/",
            "thread": [
              "{body.message.thread.name}"
            ],
            "id": "{body.message.name}:{body.eventTime}",
            "sender": "{body.user.name}",
            "action": "{body.common.parameters.id}",
            "message": "{body.message.name}",
            "message_after": "/messages/",
            "acknowledge": {}
          }
        ]
      }
    }
  },
  "instagram": {
    "name": "Instagram",
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 333,
      "replyCharacterUnit": "utf16"
    },
    "surface": {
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
            "{body.message.is_echo}",
            "{body.message.is_deleted}"
          ]
        }
      ],
      "reply": {
        "credential": "access_token",
        "request": "POST /v27.0/{address.route}/messages",
        "body": {
          "recipient": {
            "id": "{address.space}"
          },
          "message": {
            "text": "{text}"
          }
        },
        "id": "{body.message_id}",
        "error": "{body.error.message}"
      },
      "actions": {
        "max_actions": 3,
        "max_label": 20,
        "max_id": 1000,
        "post": {
          "credential": "access_token",
          "request": "POST /v27.0/{address.route}/messages",
          "body": {
            "recipient": {
              "id": "{address.space}"
            },
            "message": {
              "attachment": {
                "type": "template",
                "payload": {
                  "template_type": "button",
                  "text": "{text}",
                  "buttons": "{actions}"
                }
              }
            }
          },
          "button": {
            "type": "postback",
            "title": "{action.label}",
            "payload": "{action.id}"
          },
          "id": "{body.message_id}",
          "error": "{body.error.message}"
        },
        "receive": [
          {
            "event": "postback",
            "kind": "direct",
            "space": "{body.sender.id}",
            "id": "{body.sender.id}:{body.timestamp}",
            "sender": "{body.sender.id}",
            "action": "{body.postback.payload}"
          }
        ]
      },
      "typing": {
        "credential": "access_token",
        "request": "POST /v27.0/{address.route}/messages",
        "body": {
          "recipient": {
            "id": "{address.space}"
          },
          "sender_action": "typing_on"
        }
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
      },
      "actions": {
        "max_actions": 4,
        "max_label": 20,
        "max_id": 300,
        "max_text": 160,
        "post": {
          "credential": "channel_access_token",
          "request": "POST /v2/bot/message/push",
          "body": {
            "to": "{address.space}",
            "messages": [
              {
                "type": "template",
                "altText": "{text}",
                "template": {
                  "type": "buttons",
                  "text": "{text}",
                  "actions": "{actions}"
                }
              }
            ]
          },
          "button": {
            "type": "postback",
            "label": "{action.label}",
            "data": "{action.id}"
          },
          "id": "{body.sentMessages.0.id}",
          "error": "{body.message}"
        },
        "receive": [
          {
            "event": "postback",
            "when": {
              "{body.source.type}": "user",
              "{body.mode}": "active"
            },
            "kind": "direct",
            "space": "{body.source.userId}",
            "id": "{delivery.id}",
            "sender": "{body.source.userId}",
            "action": "{body.postback.data}"
          },
          {
            "event": "postback",
            "when": {
              "{body.source.type}": "group",
              "{body.mode}": "active"
            },
            "kind": "shared",
            "space": "{body.source.groupId}",
            "id": "{delivery.id}",
            "sender": "{body.source.userId}",
            "action": "{body.postback.data}"
          },
          {
            "event": "postback",
            "when": {
              "{body.source.type}": "room",
              "{body.mode}": "active"
            },
            "kind": "shared",
            "space": "{body.source.roomId}",
            "id": "{delivery.id}",
            "sender": "{body.source.userId}",
            "action": "{body.postback.data}"
          }
        ]
      },
      "typing": {
        "credential": "channel_access_token",
        "request": "POST /v2/bot/chat/loading/start",
        "space_starts_with": "U",
        "body": {
          "chatId": "{address.space}"
        },
        "static_body": {
          "loadingSeconds": 20
        }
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
  "microsoft-teams": {
    "name": "Microsoft Teams",
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 40000,
      "replyCharacterUnit": "utf16"
    },
    "surface": {
      "resource_notification": {
        "examples": [
          {
            "from": "https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage#notifications-without-resource-data",
            "inputs": {
              "team": "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b",
              "channel": "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2"
            },
            "tenant": "2432b57b-0abd-43db-aa7b-16eadd115d34",
            "subscription": "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c",
            "secret": "fixture-registration-state",
            "notification": {
              "value": [
                {
                  "subscriptionId": "9f9d1ed0-c9cc-42e7-8d80-a7fc4b0cda3c",
                  "tenantId": "2432b57b-0abd-43db-aa7b-16eadd115d34",
                  "clientState": "fixture-registration-state",
                  "changeType": "created",
                  "resource": "teams('fbe2bf47-16c8-47cf-b4a5-4b9b187c508b')/channels('19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2')/messages('1612293113399')",
                  "resourceData": {
                    "id": "1612293113399"
                  }
                }
              ]
            },
            "response": {
              "id": "1612293113399",
              "channelIdentity": {
                "teamId": "fbe2bf47-16c8-47cf-b4a5-4b9b187c508b",
                "channelId": "19:4a95f7d8db4c4e7fae857bcebe0623e6@thread.tacv2"
              },
              "replyToId": null,
              "deletedDateTime": null,
              "createdDateTime": "2021-02-02T18:11:53.399Z",
              "messageType": "message",
              "from": {
                "user": {
                  "id": "8ea0e38b-efb3-4757-924a-5f94061cf8c2"
                }
              },
              "body": {
                "content": "Canonical message",
                "contentType": "text"
              }
            },
            "expected": {
              "url": "https://graph.microsoft.com/v1.0/teams/fbe2bf47-16c8-47cf-b4a5-4b9b187c508b/channels/19%3A4a95f7d8db4c4e7fae857bcebe0623e6%40thread.tacv2/messages/1612293113399",
              "id": "1612293113399",
              "sender": "8ea0e38b-efb3-4757-924a-5f94061cf8c2",
              "content": "Canonical message",
              "format": "text",
              "occurred_at": "2021-02-02T18:11:53.399Z"
            }
          }
        ],
        "base_url": "https://graph.microsoft.com",
        "credential": "graph_channel",
        "inputs": {
          "team": "^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$",
          "channel": "^19:[A-Za-z0-9_-]+@thread[.][A-Za-z0-9.]+$"
        },
        "id_pattern": "^[0-9]{1,24}$",
        "request": "/v1.0/teams/{team}/channels/{channel}/messages/{id}",
        "resource_template": "teams('{team}')/channels('{channel}')/messages('{id}')",
        "registration": {
          "collection": "/v1.0/subscriptions",
          "resource": "/teams/{team}/channels/{channel}/messages",
          "min_lifetime_seconds": 2700,
          "max_lifetime_seconds": 259200,
          "validation_query": "validationToken",
          "setup": {
            "tenant_label": "Tenant ID",
            "input_labels": {
              "team": "Team ID",
              "channel": "Channel ID"
            }
          },
          "list": {
            "items": "value",
            "next_link": "@odata.nextLink",
            "cursor_query": [
              "$skiptoken",
              "$skip"
            ]
          },
          "create": {
            "resource": "{resource}",
            "changeType": "created",
            "notificationUrl": "{callback}",
            "lifecycleNotificationUrl": "{lifecycle_callback}",
            "includeResourceData": false,
            "expirationDateTime": "{expires_at}",
            "clientState": "{secret}"
          },
          "renew": {
            "expirationDateTime": "{expires_at}"
          },
          "receipt": {
            "id": "id",
            "resource": "resource",
            "callback": "notificationUrl",
            "lifecycle_callback": "lifecycleNotificationUrl",
            "creator": "creatorId",
            "expires_at": "expirationDateTime",
            "token": "clientState",
            "when": {
              "changeType": "created"
            }
          },
          "lifecycle": {
            "event": "lifecycleEvent",
            "actions": {
              "reauthorizationRequired": "renew",
              "subscriptionRemoved": "recreate"
            }
          }
        },
        "notification": {
          "items": "value",
          "token": "clientState",
          "token_max_length": 128,
          "subscription": "subscriptionId",
          "tenant": "tenantId",
          "resource": "resource",
          "id": "resourceData.id",
          "when": {
            "changeType": "created"
          }
        },
        "response": {
          "inputs": {
            "team": "channelIdentity.teamId",
            "channel": "channelIdentity.channelId"
          },
          "id": "id",
          "sender": "from.user.id",
          "text": "body.content",
          "content_format": "body.contentType",
          "occurred_at": "createdDateTime",
          "when": {
            "messageType": "message",
            "deletedDateTime": null,
            "replyToId": null
          }
        },
        "reply": {
          "suffix": "/replies",
          "body": {
            "body": {
              "contentType": "text",
              "content": "{text}"
            }
          },
          "id": "id",
          "parent": "replyToId",
          "sender": "from.user.id",
          "tenant": "from.user.tenantId",
          "identity": {
            "request": "/v1.0/me",
            "id": "id"
          }
        }
      },
      "route": "{body.channelData.tenant.id}",
      "base": "{body.serviceUrl}",
      "base_hosts": [
        "smba.trafficmanager.net",
        "smba.infra.gcc.teams.microsoft.com",
        "smba.infra.gov.teams.microsoft.us",
        "smba.infra.dod.teams.microsoft.us"
      ],
      "messages": [
        {
          "event": "message",
          "when": {
            "{body.conversation.conversationType}": "personal"
          },
          "skip_when": [
            {
              "{body.from.role}": "bot"
            },
            {
              "{body.from.id}": "{body.recipient.id}"
            }
          ],
          "kind": "direct",
          "space": "{body.conversation.id}",
          "id": "{body.id}",
          "sender": "{body.from.id}",
          "text": "{body.text}"
        },
        {
          "event": "message",
          "when": {
            "{body.conversation.conversationType}": "groupChat"
          },
          "skip_when": [
            {
              "{body.from.role}": "bot"
            },
            {
              "{body.from.id}": "{body.recipient.id}"
            }
          ],
          "mention": {
            "items": "body.entities",
            "when": {
              "type": "mention"
            },
            "id": "mentioned.id",
            "equals": "{body.recipient.id}"
          },
          "kind": "shared",
          "space": "{body.conversation.id}",
          "id": "{body.id}",
          "sender": "{body.from.id}",
          "text": "{body.text}"
        },
        {
          "event": "message",
          "when": {
            "{body.conversation.conversationType}": "channel"
          },
          "skip_when": [
            {
              "{body.from.role}": "bot"
            },
            {
              "{body.from.id}": "{body.recipient.id}"
            }
          ],
          "mention": {
            "items": "body.entities",
            "when": {
              "type": "mention"
            },
            "id": "mentioned.id",
            "equals": "{body.recipient.id}"
          },
          "kind": "shared",
          "space": "{body.conversation.id}",
          "id": "{body.id}",
          "sender": "{body.from.id}",
          "text": "{body.text}"
        }
      ],
      "reply": {
        "credential": "bot",
        "request": "POST /v3/conversations/{address.space}/activities",
        "encoded_path": true,
        "body": {
          "type": "message",
          "text": "{text}"
        },
        "error": "{body.error.message}"
      },
      "actions": {
        "max_actions": 6,
        "max_label": 80,
        "max_id": 255,
        "post": {
          "credential": "bot",
          "request": "POST /v3/conversations/{address.space}/activities",
          "encoded_path": true,
          "body": {
            "type": "message",
            "attachments": [
              {
                "contentType": "application/vnd.microsoft.card.adaptive",
                "content": {
                  "type": "AdaptiveCard",
                  "version": "1.4",
                  "body": [
                    {
                      "type": "TextBlock",
                      "text": "{text}",
                      "wrap": true
                    }
                  ],
                  "actions": "{actions}"
                }
              }
            ]
          },
          "button": {
            "type": "Action.Submit",
            "title": "{action.label}",
            "data": {
              "action": "{action.id}"
            }
          },
          "styles": {
            "primary": {
              "style": "positive"
            },
            "danger": {
              "style": "destructive"
            }
          },
          "id": "{body.id}",
          "error": "{body.error.message}"
        },
        "update": {
          "credential": "bot",
          "request": "PUT /v3/conversations/{address.space}/activities/{message}",
          "encoded_path": true,
          "body": {
            "text": "{text}"
          },
          "static_body": {
            "type": "message"
          },
          "error": "{body.error.message}"
        },
        "receive": [
          {
            "event": "message",
            "when": {
              "{body.conversation.conversationType}": "personal"
            },
            "skip_when": [
              {
                "{body.from.role}": "bot"
              }
            ],
            "kind": "direct",
            "space": "{body.conversation.id}",
            "id": "{body.id}",
            "sender": "{body.from.id}",
            "action": "{body.value.action}",
            "message": "{body.replyToId}"
          },
          {
            "event": "message",
            "when": {
              "{body.conversation.conversationType}": "groupChat"
            },
            "skip_when": [
              {
                "{body.from.role}": "bot"
              }
            ],
            "kind": "shared",
            "space": "{body.conversation.id}",
            "id": "{body.id}",
            "sender": "{body.from.id}",
            "action": "{body.value.action}",
            "message": "{body.replyToId}"
          },
          {
            "event": "message",
            "when": {
              "{body.conversation.conversationType}": "channel"
            },
            "skip_when": [
              {
                "{body.from.role}": "bot"
              }
            ],
            "kind": "shared",
            "space": "{body.conversation.id}",
            "id": "{body.id}",
            "sender": "{body.from.id}",
            "action": "{body.value.action}",
            "message": "{body.replyToId}"
          }
        ]
      },
      "typing": {
        "credential": "bot",
        "request": "POST /v3/conversations/{address.space}/activities",
        "encoded_path": true,
        "body": {},
        "static_body": {
          "type": "typing"
        }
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
          "manifest": {
            "event": "message.im",
            "scopes": [
              "im:history"
            ]
          },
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
          "manifest": {
            "event": "app_mention",
            "scopes": [
              "app_mentions:read"
            ]
          },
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
        "scopes": [
          "chat:write"
        ],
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
      },
      "actions": {
        "max_actions": 25,
        "max_label": 75,
        "max_id": 255,
        "max_text": 3000,
        "post": {
          "credential": "bot_token",
          "request": "POST /api/chat.postMessage",
          "json": true,
          "scopes": [
            "chat:write"
          ],
          "body": {
            "channel": "{address.space}",
            "thread_ts": "{address.thread}",
            "text": "{text}",
            "blocks": [
              {
                "type": "section",
                "text": {
                  "type": "plain_text",
                  "text": "{text}"
                }
              },
              {
                "type": "actions",
                "elements": "{actions}"
              }
            ]
          },
          "static_body": {
            "unfurl_links": false,
            "unfurl_media": false
          },
          "button": {
            "type": "button",
            "text": {
              "type": "plain_text",
              "text": "{action.label}"
            },
            "action_id": "{action.id}",
            "value": "{action.id}"
          },
          "styles": {
            "primary": {
              "style": "primary"
            },
            "danger": {
              "style": "danger"
            }
          },
          "expect": {
            "ok": true
          },
          "id": "{body.ts}",
          "error": "{body.error}"
        },
        "update": {
          "credential": "bot_token",
          "request": "POST /api/chat.update",
          "json": true,
          "body": {
            "channel": "{address.space}",
            "ts": "{message}",
            "text": "{text}"
          },
          "static_body": {
            "blocks": []
          },
          "expect": {
            "ok": true
          },
          "error": "{body.error}"
        },
        "receive": [
          {
            "decode": "payload",
            "when": {
              "{body.type}": "block_actions"
            },
            "kind": "direct",
            "route": "{body.team.id}",
            "space": "{body.channel.id}",
            "space_starts_with": "D",
            "thread": [
              "{body.message.thread_ts}"
            ],
            "id": "{body.channel.id}:{body.actions.0.action_ts}",
            "sender": "{body.user.id}",
            "action": "{body.actions.0.action_id}",
            "message": "{body.container.message_ts}"
          },
          {
            "decode": "payload",
            "when": {
              "{body.type}": "block_actions"
            },
            "kind": "shared",
            "route": "{body.team.id}",
            "space": "{body.channel.id}",
            "thread": [
              "{body.message.thread_ts}"
            ],
            "id": "{body.channel.id}:{body.actions.0.action_ts}",
            "sender": "{body.user.id}",
            "action": "{body.actions.0.action_id}",
            "message": "{body.container.message_ts}"
          }
        ]
      },
      "manifest": {
        "format": "json",
        "create_url": "https://api.slack.com/apps?new_app=1&manifest_json=",
        "scopes": "oauth_config.scopes.bot",
        "events": "settings.event_subscriptions.bot_events",
        "actions": "settings.interactivity",
        "actions_body": {
          "is_enabled": true,
          "request_url": "{events_url}"
        },
        "body": {
          "display_information": {
            "name": "{name}"
          },
          "features": {
            "app_home": {
              "home_tab_enabled": false,
              "messages_tab_enabled": true,
              "messages_tab_read_only_enabled": false
            },
            "bot_user": {
              "display_name": "{name}",
              "always_online": true
            }
          },
          "oauth_config": {
            "scopes": {
              "bot": []
            }
          },
          "settings": {
            "event_subscriptions": {
              "request_url": "{events_url}",
              "bot_events": []
            },
            "org_deploy_enabled": false,
            "socket_mode_enabled": false,
            "token_rotation_enabled": false
          }
        }
      },
      "typing": {
        "credential": "bot_token",
        "request": "POST /api/assistant.threads.setStatus",
        "requires": [
          "address.thread"
        ],
        "scopes": [
          "chat:write"
        ],
        "body": {
          "channel_id": "{address.space}",
          "thread_ts": "{address.thread}",
          "status": "is typing..."
        },
        "expect": {
          "ok": true
        },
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
      "actions": {
        "max_actions": 10,
        "max_label": 64,
        "max_id": 64,
        "post": {
          "credential": "bot_token",
          "request": "POST /sendMessage",
          "json": true,
          "body": {
            "chat_id": "{address.space}",
            "message_thread_id": "{address.thread}",
            "text": "{text}",
            "reply_markup": {
              "inline_keyboard": "{actions}"
            }
          },
          "layout": "rows",
          "button": {
            "text": "{action.label}",
            "callback_data": "{action.id}"
          },
          "expect": {
            "ok": true
          },
          "id": "{body.result.message_id}",
          "error": "{body.description}"
        },
        "update": {
          "credential": "bot_token",
          "request": "POST /editMessageText",
          "json": true,
          "body": {
            "chat_id": "{address.space}",
            "message_id": "{message}",
            "text": "{text}"
          },
          "expect": {
            "ok": true
          },
          "error": "{body.description}"
        },
        "receive": [
          {
            "event": "callback_query",
            "when": {
              "{body.callback_query.message.chat.type}": "private"
            },
            "kind": "direct",
            "space": "{body.callback_query.message.chat.id}",
            "thread": [
              "{body.callback_query.message.message_thread_id}"
            ],
            "id": "{body.callback_query.id}",
            "sender": "{body.callback_query.from.id}",
            "action": "{body.callback_query.data}",
            "message": "{body.callback_query.message.message_id}",
            "acknowledge": {
              "method": "answerCallbackQuery",
              "callback_query_id": "{body.callback_query.id}"
            }
          },
          {
            "event": "callback_query",
            "kind": "shared",
            "space": "{body.callback_query.message.chat.id}",
            "thread": [
              "{body.callback_query.message.message_thread_id}"
            ],
            "id": "{body.callback_query.id}",
            "sender": "{body.callback_query.from.id}",
            "action": "{body.callback_query.data}",
            "message": "{body.callback_query.message.message_id}",
            "acknowledge": {
              "method": "answerCallbackQuery",
              "callback_query_id": "{body.callback_query.id}"
            }
          }
        ]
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
  "viber": {
    "name": "Viber",
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 7000
    },
    "surface": {
      "messages": [
        {
          "event": "message",
          "when": {
            "{body.message.type}": "text"
          },
          "kind": "direct",
          "space": "{body.sender.id}",
          "id": "{delivery.id}",
          "sender": "{body.sender.id}",
          "text": "{body.message.text}"
        }
      ],
      "reply": {
        "credential": "bot_token",
        "request": "POST /send_message",
        "body": {
          "receiver": "{address.space}",
          "sender": {
            "name": "{settings.sender_name}"
          },
          "type": "text",
          "text": "{text}"
        },
        "expect": {
          "status": 0
        },
        "error": "{body.status_message}"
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
      },
      "actions": {
        "max_actions": 3,
        "max_label": 20,
        "max_id": 256,
        "max_text": 1024,
        "post": {
          "credential": "access_token",
          "request": "POST /v27.0/{address.route}/messages",
          "body": {
            "recipient": "{address.space}",
            "interactive": {
              "body": {
                "text": "{text}"
              },
              "action": {
                "buttons": "{actions}"
              }
            }
          },
          "static_body": {
            "messaging_product": "whatsapp",
            "recipient_type": "individual",
            "type": "interactive"
          },
          "button": {
            "type": "reply",
            "reply": {
              "id": "{action.id}",
              "title": "{action.label}"
            }
          },
          "id": "{body.messages.0.id}",
          "error": "{body.error.message}"
        },
        "receive": [
          {
            "event": "messages",
            "each": "body.value.messages",
            "when": {
              "{body.value.messaging_product}": "whatsapp",
              "{item.type}": "interactive",
              "{item.interactive.type}": "button_reply"
            },
            "kind": "direct",
            "space": "{item.from_user_id}",
            "id": "{item.id}",
            "sender": "{item.from_user_id}",
            "action": "{item.interactive.button_reply.id}",
            "message": "{item.context.id}"
          }
        ]
      },
      "typing": {
        "credential": "access_token",
        "request": "POST /v27.0/{address.route}/messages",
        "requires": [
          "message"
        ],
        "body": {
          "message_id": "{message}"
        },
        "static_body": {
          "messaging_product": "whatsapp",
          "status": "read",
          "typing_indicator": {
            "type": "text"
          }
        },
        "expect": {
          "success": true
        },
        "error": "{body.error.message}"
      }
    }
  }
} as const satisfies Readonly<Record<string, ChannelDefinition>>
