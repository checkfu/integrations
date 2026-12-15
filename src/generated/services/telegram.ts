// Generated from catalog/services/telegram.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "telegram",
  "name": "Telegram",
  "surfaces": {
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 4096
    },
    "webhook": {
      "setup": "generate"
    }
  },
  "reference": {
    "domain": "telegram.org",
    "categories": [
      "messaging"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://api.telegram.org",
        "body": "form",
        "accepts": [
          {
            "credential": "bot_token",
            "send": {
              "path": "/bot{token}"
            }
          }
        ],
        "actions": [
          {
            "name": "getMe",
            "request": "GET /getMe",
            "summary": "A simple method for testing your bot's authentication token. Returns the bot's own details."
          },
          {
            "name": "sendMessage",
            "request": "POST /sendMessage",
            "summary": "Sends a text message (1 to 4096 characters) to a chat, optionally into a forum topic (message_thread_id). Returns the sent message.",
            "input": {
              "chat_id": {
                "type": "string",
                "required": true,
                "description": "The chat to send to: its id, or a channel's @username."
              },
              "text": {
                "type": "string",
                "required": true,
                "description": "Text of the message to be sent, 1 to 4096 characters."
              },
              "message_thread_id": {
                "type": "integer",
                "description": "Unique identifier for the target message thread (topic) of a forum; for forum supergroups only."
              }
            }
          },
          {
            "name": "getWebhookInfo",
            "request": "GET /getWebhookInfo",
            "summary": "Gets the current webhook status."
          }
        ],
        "check": {
          "request": "GET /getMe",
          "expect": {
            "ok": true
          },
          "account": "{result.username}"
        }
      },
      "events": {
        "accepts": [
          {
            "credential": "webhook_secret"
          }
        ],
        "requires": "A bot, and an address that Telegram can reach over HTTPS (TLS 1.2 or newer) on port 443, 80, 88 or 8443. While a webhook is set, getUpdates cannot be used for the same bot.",
        "setup": [
          "Choose a secret token of 1 to 256 characters (letters, digits, underscore, hyphen), and keep a copy of it.",
          "Call setWebhook for your bot with url set to this address and secret_token set to the same secret: {events_url}",
          "Telegram then sends every update to that address as an HTTPS POST with the header X-Telegram-Bot-Api-Secret-Token holding the secret.",
          {
            "text": "For a group, add the bot to it. With privacy mode on, the default for a bot that is not an admin, the bot receives only commands meant for it and replies to its messages; to receive every message, turn privacy mode off with /setprivacy in @BotFather, then remove the bot from the group and add it again.",
            "when": "always"
          }
        ],
        "verify": {
          "type": "token",
          "header": "X-Telegram-Bot-Api-Secret-Token",
          "token_max_length": 256
        },
        "type_from_key": {
          "in": "body",
          "keys": [
            "message",
            "edited_message",
            "channel_post",
            "edited_channel_post",
            "business_connection",
            "business_message",
            "edited_business_message",
            "deleted_business_messages",
            "guest_message",
            "message_reaction",
            "message_reaction_count",
            "inline_query",
            "chosen_inline_result",
            "callback_query",
            "widget_query",
            "shared_widget_query",
            "shipping_query",
            "pre_checkout_query",
            "purchased_paid_media",
            "poll",
            "poll_answer",
            "my_chat_member",
            "chat_member",
            "chat_join_request",
            "chat_boost",
            "removed_chat_boost",
            "managed_bot",
            "subscription",
            "stopped_message_generation"
          ]
        },
        "event_id": "{body.update_id}",
        "subscribe": {
          "credential": "bot_token",
          "request": "POST /setWebhook",
          "body": {
            "url": "{events_url}",
            "allowed_updates": "{types}",
            "secret_token": "{secret}"
          },
          "secret": {
            "generate": true,
            "pattern": "^[A-Za-z0-9_-]{1,256}$"
          },
          "expect": {
            "ok": true,
            "result": true
          },
          "unsubscribe": "POST /deleteWebhook",
          "response_example": {
            "source": "https://core.telegram.org/bots/api#setwebhook",
            "request_url": "https://example.com/webhooks",
            "request_events": [
              "message",
              "callback_query"
            ],
            "request": {
              "method": "POST",
              "url": "https://api.telegram.org/setWebhook",
              "secret": "receiver_fixture-secret",
              "headers": {
                "Content-Type": "application/json"
              },
              "body": {
                "url": "https://example.com/webhooks",
                "allowed_updates": [
                  "message",
                  "callback_query"
                ],
                "secret_token": "receiver_fixture-secret"
              }
            },
            "cleanup_request": {
              "method": "POST",
              "url": "https://api.telegram.org/deleteWebhook"
            },
            "body": {
              "ok": true,
              "result": true
            }
          }
        },
        "occurred_at": {
          "value": "{body.message.date}",
          "unit": "s"
        }
      },
      "channel": {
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
    "credentials": {
      "bot_token": {
        "type": "secret",
        "label": "Bot token",
        "permissions": "Acts as the bot, and as nothing else: it can read and send messages only in chats the bot is in, and in a group it sees only what the bot's privacy mode lets it see. Anyone holding the token controls the bot; BotFather's /token command issues a new one and ends the old one.",
        "fields": [
          {
            "id": "token",
            "label": "Bot token",
            "secret": true,
            "placeholder": "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11",
            "help": "In Telegram, open @BotFather and send /newbot, then follow the steps until it gives you a token. For a bot you already have, /token issues a new one."
          }
        ]
      },
      "webhook_secret": {
        "type": "secret",
        "label": "Webhook secret token",
        "permissions": "Proves a request came from Telegram. Grants no access to Telegram.",
        "fields": [
          {
            "id": "secret",
            "label": "Webhook secret token",
            "secret": true,
            "pattern": "^[A-Za-z0-9_-]{1,256}$",
            "help": "The secret_token you give setWebhook: 1 to 256 characters, letters, digits, underscore and hyphen only."
          }
        ]
      }
    },
    "sources": {
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://telegram.org/press",
          "https://core.telegram.org/bots/api",
          "https://core.telegram.org/bots/api-changelog"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://core.telegram.org/bots/api",
          "https://core.telegram.org/bots/features",
          "https://core.telegram.org/bots/tutorial",
          "https://core.telegram.org/bots/api/methods/setwebhook.md"
        ]
      },
      "api": {
        "read": "2026-12-07",
        "from": [
          "https://core.telegram.org/bots/api",
          "https://core.telegram.org/bots/api/methods/getme.md",
          "https://core.telegram.org/bots/api#getchat",
          "https://core.telegram.org/bots/api/methods/sendmessage.md",
          "https://core.telegram.org/bots/api/types/botfullinfo.md"
        ]
      },
      "events": {
        "read": "2026-12-07",
        "from": [
          "https://core.telegram.org/bots/api",
          "https://core.telegram.org/bots/api/methods/setwebhook.md",
          "https://core.telegram.org/bots/webhooks",
          "https://core.telegram.org/bots/features#privacy-mode"
        ],
        "quote": "A secret token to be sent in a header"
      },
      "channel": {
        "read": "2026-12-07",
        "from": [
          "https://core.telegram.org/bots/api#sendchataction",
          "https://core.telegram.org/bots/api",
          "https://core.telegram.org/bots/features",
          "https://core.telegram.org/bots/api/methods/sendmessage.md",
          "https://core.telegram.org/bots/api#inlinekeyboardmarkup",
          "https://core.telegram.org/bots/api#callbackquery",
          "https://core.telegram.org/bots/api#editmessagetext",
          "https://core.telegram.org/bots/api#making-requests-when-getting-updates"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
