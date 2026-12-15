// Generated from catalog/services/viber.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "viber",
  "name": "Viber",
  "surfaces": {
    "webhook": {
      "setup": "import"
    },
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 7000
    }
  },
  "reference": {
    "domain": "viber.com",
    "categories": [
      "messaging"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://chatapi.viber.com/pa",
        "accepts": [
          {
            "credential": "bot_token",
            "send": {
              "header": "X-Viber-Auth-Token",
              "value": "{token}"
            }
          }
        ],
        "check": {
          "request": "POST /get_account_info",
          "body": {},
          "account": "{id}",
          "response_fields": [
            "id"
          ],
          "expect": {
            "status": 0
          },
          "examples": [
            {
              "credential": "bot_token",
              "credential_values": {
                "token": "fixture-token"
              },
              "request": {
                "method": "POST",
                "url": "https://chatapi.viber.com/pa/get_account_info",
                "headers": {
                  "Content-Type": "application/json"
                },
                "body": {}
              },
              "auth_headers": {
                "X-Viber-Auth-Token": "fixture-token"
              },
              "response": {
                "body": {
                  "status": 0,
                  "status_message": "ok",
                  "id": "pa:example-bot"
                },
                "account": "pa:example-bot"
              },
              "refused_responses": [
                {
                  "status": 2,
                  "status_message": "invalidAuthToken"
                }
              ]
            }
          ]
        }
      },
      "events": {
        "accepts": [
          {
            "credential": "bot_token"
          }
        ],
        "requires": "A Viber bot account and its authentication token. Viber accepts only an HTTPS address with a valid certificate from a trusted authority.",
        "setup": [
          "Copy the bot's authentication token.",
          "Send a set_webhook request for the bot with url set to this address: {events_url}",
          "Viber answers the request by sending a callback whose event is webhook, and expects HTTP 200."
        ],
        "subscribe": {
          "credential": "bot_token",
          "request": "POST /set_webhook",
          "body": {
            "url": "{events_url}",
            "send_name": true,
            "send_photo": false
          },
          "secret": {
            "held": true
          },
          "expect": {
            "status": 0
          },
          "unsubscribe": "POST /set_webhook",
          "unsubscribe_body": {
            "url": ""
          },
          "unsubscribe_expect": {
            "status": 0
          },
          "response_example": {
            "source": "https://developers.viber.com/docs/api/rest-bot-api/#setting-a-webhook",
            "request_url": "https://example.com/webhooks",
            "request_events": [],
            "request": {
              "method": "POST",
              "url": "https://chatapi.viber.com/pa/set_webhook",
              "body": {
                "url": "https://example.com/webhooks",
                "send_name": true,
                "send_photo": false
              }
            },
            "cleanup_request": {
              "method": "POST",
              "url": "https://chatapi.viber.com/pa/set_webhook",
              "body": {
                "url": ""
              }
            },
            "body": {
              "status": 0,
              "status_message": "ok",
              "event_types": [
                "delivered",
                "seen",
                "failed",
                "subscribed",
                "unsubscribed",
                "conversation_started"
              ]
            }
          }
        },
        "by_hand": true,
        "verify": {
          "type": "hmac_sha256",
          "encoding": "hex",
          "header": "X-Viber-Content-Signature",
          "header_format": "{signature}",
          "signed_content": "{body}"
        },
        "event_type": "{body.event}",
        "event_id": "{body.message_token}",
        "field_formats": {
          "id": "positive_int64"
        },
        "examples": [
          {
            "name": "Published signature for a delivered callback",
            "source": "https://developers.viber.com/docs/api/rest-bot-api/#callbacks",
            "at": "2026-12-12T00:00:00Z",
            "secret": "4453b6ac12345678-e02c5f12174805f9-daec9cbb5448c51f",
            "headers": {
              "X-Viber-Content-Signature": "b8046cb85baaa7909d211779da609db0bd4e3c3cf63620a66a80b3e0a4228357"
            },
            "body": "{  \r\n   \"event\":\"delivered\",\r\n   \"timestamp\":1457764197627,\r\n   \"message_token\":491266184665523145,\r\n   \"user_id\":\"01234567890A=\"\r\n}",
            "expected": {
              "proof": "signature",
              "event": "delivered",
              "id": "491266184665523145",
              "account": null
            }
          }
        ],
        "types": [
          {
            "type": "message",
            "summary": "A user sent the bot a message."
          },
          {
            "type": "delivered",
            "summary": "A message the bot sent reached the user's device."
          },
          {
            "type": "seen",
            "summary": "The user opened the conversation holding a message the bot sent."
          },
          {
            "type": "webhook",
            "summary": "Viber's confirmation callback after a set_webhook request."
          }
        ]
      },
      "channel": {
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
    "settings": [
      {
        "id": "sender_name",
        "label": "Sender name",
        "pattern": "^.{1,28}$",
        "help": "The name Viber shows as the sender of the bot's messages, up to 28 characters. Viber requires it on every message."
      }
    ],
    "credentials": {
      "bot_token": {
        "type": "secret",
        "label": "Bot token",
        "permissions": "Use the authentication token assigned to your Viber bot.",
        "fields": [
          {
            "id": "token",
            "label": "Bot token",
            "secret": true
          }
        ]
      }
    },
    "sources": {
      "api": {
        "read": "2026-12-08",
        "from": [
          "https://developers.viber.com/docs/api/rest-bot-api/"
        ],
        "quote": "get_account_info"
      },
      "settings": {
        "read": "2026-12-12",
        "from": [
          "https://developers.viber.com/docs/api/rest-bot-api/#general-send-message-parameters"
        ]
      },
      "events": {
        "read": "2026-12-12",
        "from": [
          "https://developers.viber.com/docs/api/rest-bot-api/#callbacks",
          "https://developers.viber.com/docs/api/rest-bot-api/#setting-a-webhook"
        ],
        "quote": "The signature is HMAC with SHA256 that will use the authentication token as the key and the JSON as the value."
      },
      "channel": {
        "read": "2026-12-12",
        "from": [
          "https://developers.viber.com/docs/api/rest-bot-api/#receive-message-from-user",
          "https://developers.viber.com/docs/api/rest-bot-api/#send-message",
          "https://developers.viber.com/docs/api/rest-bot-api/#text-message",
          "https://developers.viber.com/docs/api/rest-bot-api/#setting-a-webhook",
          "https://developers.viber.com/docs/api/rest-bot-api/#removing-your-webhook"
        ]
      }
    },
    "gaps": [
      {
        "surface": "channel",
        "needs": "channel.viber_live_delivery_and_reply",
        "detail": "The published callback signature verifies offline. The message ID is the signed message_token read as exact digits. The reply receipt's message_token is a number beyond the safe integer range and is not read. Pictures, files and other message types are not mapped. A callback names no bot account, so the token that verifies it identifies the bot. A live delivery and reply receipt are pending."
      },
      {
        "surface": "api",
        "needs": "api.owner_read_receipt",
        "detail": "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending."
      }
    ]
  }
} as const satisfies ServiceDefinition
