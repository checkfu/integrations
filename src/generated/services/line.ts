// Generated from catalog/services/line.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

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
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://developers.line.biz/en/docs/messaging-api/sending-messages/",
                "input": {
                  "to": "U4af4980629",
                  "messages": [
                    {
                      "type": "text",
                      "text": "Hello, world!"
                    }
                  ]
                },
                "request": {
                  "method": "POST",
                  "url": "https://api.line.me/v2/bot/message/push",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "to": "U4af4980629",
                    "messages": [
                      {
                        "type": "text",
                        "text": "Hello, world!"
                      }
                    ]
                  }
                },
                "operation": {
                  "path": "/v2/bot/message/push",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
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
          "Copy the channel secret from the channel's Basic settings tab.",
          "On the channel's Messaging API tab, enter this as the Webhook URL: {events_url}",
          {
            "text": "On the channel's Messaging API tab, turn on Use webhook. LINE sends no events while it is off, and its API cannot turn it on.",
            "when": "always"
          },
          "Choose Verify. LINE's check is an empty list of events, which is answered for you."
        ],
        "subscribe": {
          "credential": "channel_access_token",
          "request": "PUT /v2/bot/channel/webhook/endpoint",
          "body": {
            "endpoint": "{events_url}"
          },
          "secret": {
            "held": true
          },
          "response_example": {
            "source": "https://developers.line.biz/en/reference/messaging-api/#set-webhook-endpoint-url",
            "request_url": "https://example.com/webhooks",
            "request_events": [],
            "request": {
              "method": "PUT",
              "url": "https://api.line.me/v2/bot/channel/webhook/endpoint",
              "body": {
                "endpoint": "https://example.com/webhooks"
              }
            },
            "body": {}
          }
        },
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
            "help": "In the LINE Developers Console, open your Messaging API channel, then the Messaging API tab, and issue a long-lived channel access token. Long-lived tokens do not expire; the other kinds (v2.1, short-lived and stateless) do, and are not supported."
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
          "https://raw.githubusercontent.com/line/line-openapi/main/messaging-api.yml",
          "https://developers.line.biz/en/reference/messaging-api/#display-a-loading-indicator",
          "https://developers.line.biz/en/docs/messaging-api/getting-user-ids/",
          "https://developers.line.biz/en/reference/messaging-api/#buttons",
          "https://developers.line.biz/en/reference/messaging-api/#postback-event",
          "https://developers.line.biz/en/reference/messaging-api/#set-webhook-endpoint-url"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
