// Generated from catalog/services/facebook-messenger.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "facebook-messenger",
  "name": "Facebook Messenger",
  "surfaces": {
    "webhook": {
      "setup": "import"
    },
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 2000,
      "replyCharacterUnit": "utf16"
    }
  },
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
            "request_media_type": "application/json",
            "response_media_type": "application/json",
            "success_status": 200,
            "examples": [
              {
                "source": "https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages",
                "input": {
                  "recipient": {
                    "id": "1254477777772919"
                  },
                  "messaging_type": "RESPONSE",
                  "message": {
                    "text": "Hello, world!"
                  }
                },
                "request": {
                  "method": "POST",
                  "url": "https://graph.facebook.com/v27.0/me/messages",
                  "headers": {
                    "Content-Type": "application/json"
                  },
                  "body": {
                    "recipient": {
                      "id": "1254477777772919"
                    },
                    "messaging_type": "RESPONSE",
                    "message": {
                      "text": "Hello, world!"
                    }
                  }
                },
                "operation": {
                  "path": "/v27.0/me/messages",
                  "status": 200,
                  "media_type": "application/json"
                }
              }
            ],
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
          "request": "GET /v27.0/me?fields=id,name",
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
            "message",
            "delivery",
            "postback"
          ]
        },
        "event_account": "{event.recipient.id}",
        "event_id": "{event.message.mid}",
        "occurred_at": {
          "value": "{event.timestamp}",
          "unit": "ms"
        },
        "examples": [
          {
            "name": "Page text message using the Meta sample's signing algorithm",
            "source": "https://github.com/fbsamples/messenger-platform-samples/blob/733430cadefec43d4c402a89821831a59fc26665/messenger-api/messenger-api-and-webhooks/tests/test_webhook_security.py",
            "at": "2026-12-07T00:00:00Z",
            "secret": "fixture-messenger-signing-key",
            "headers": {
              "X-Hub-Signature-256": "sha256=caef7eda713d2574e7d409614d41bddaf99f2d4a08e5bfefb28412cc7e94a711"
            },
            "body": "{\"object\":\"page\",\"entry\":[{\"id\":\"13335557779\",\"time\":1796688000000,\"messaging\":[{\"sender\":{\"id\":\"12446668880\"},\"recipient\":{\"id\":\"13335557779\"},\"timestamp\":1796688000000,\"message\":{\"mid\":\"m_fixture_message\",\"text\":\"Hello from the fixture\"}}]}]}",
            "expected": {
              "proof": "signature",
              "event": null,
              "id": null,
              "account": null,
              "events": [
                {
                  "event": "message",
                  "id": "m_fixture_message",
                  "account": "13335557779"
                }
              ]
            }
          }
        ],
        "types": [
          {
            "type": "message",
            "summary": "A person sent the Page a message."
          },
          {
            "type": "postback",
            "summary": "A person pressed a postback button on a message the Page sent (messaging_postbacks)."
          }
        ],
        "by_hand": true
      },
      "channel": {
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
    "credentials": {
      "page_access_token": {
        "type": "secret",
        "label": "Page access token",
        "permissions": "Sends replies as one Facebook Page with pages_messaging. Checking an opted-in person's Page-scoped ID requires Advanced Access to Business Asset User Profile Access. The profile check only requests their ID.",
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
          "https://developers.facebook.com/docs/messenger-platform/getting-started/quick-start"
        ]
      },
      "channel": {
        "read": "2026-12-07",
        "from": [
          "https://developers.facebook.com/documentation/business-messaging/messenger-platform/identity/user-profile",
          "https://ec.europa.eu/competition/mergers/cases1/202242/M_10262_8559915_3054_3.pdf#page=199",
          "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks",
          "https://developers.facebook.com/docs/graph-api/webhooks/reference/page/",
          "https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages",
          "https://developers.facebook.com/docs/messenger-platform/send-messages/sender-actions",
          "https://developers.facebook.com/docs/messenger-platform/send-messages/buttons",
          "https://developers.facebook.com/docs/messenger-platform/reference/webhook-events/messaging_postbacks"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
