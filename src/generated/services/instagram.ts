// Generated from catalog/services/instagram.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "instagram",
  "name": "Instagram",
  "surfaces": {
    "webhook": {
      "setup": "import"
    },
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 333,
      "replyCharacterUnit": "utf16"
    }
  },
  "reference": {
    "domain": "instagram.com",
    "categories": [
      "messaging"
    ],
    "surfaces": {
      "api": {
        "type": "actions",
        "base_url": "https://graph.instagram.com",
        "accepts": [
          {
            "credential": "access_token",
            "send": {
              "header": "Authorization",
              "value": "Bearer {token}"
            }
          }
        ],
        "check": {
          "request": "GET /v27.0/me?fields=user_id,username"
        }
      },
      "events": {
        "accepts": [
          {
            "credential": "app_secret"
          }
        ],
        "requires": "A Meta app with Instagram API with Instagram Login, an Instagram professional account that granted it instagram_business_basic and instagram_business_manage_messages, a subscription of that account to the messages field, and the app set to Live to receive notifications for app users.",
        "setup": [
          "Copy the App Secret of your Meta app from App settings, Basic, in the Meta App Dashboard into the box below and connect.",
          "In the App Dashboard, open the Instagram API setup and enter this address as the Callback URL: {events_url}",
          "Enter the same verification token configured on the receiver, then verify and save. The verification token is separate from the App Secret.",
          "Subscribe the Instagram professional account to the messages field."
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
        "batch": "body.entry.*.messaging",
        "type_from_key": {
          "in": "event",
          "keys": [
            "message",
            "postback"
          ]
        },
        "event_account": "{event.recipient.id}",
        "event_id": "{event.message.mid}",
        "examples": [
          {
            "name": "Synthetic text payload signed with the documented app-secret formula",
            "source": "https://developers.facebook.com/documentation/instagram-platform/webhooks/setup#validate-payloads",
            "at": "2026-12-11T00:00:00Z",
            "secret": "fixture-instagram-app-key",
            "headers": {
              "X-Hub-Signature-256": "sha256=ba508f6e632e8dcba26c7abf6c8434ed15842d57ba8b89184eccd893db3b9eea"
            },
            "body": "{\"object\":\"instagram\",\"entry\":[{\"id\":\"17841405309211844\",\"time\":1796688000,\"messaging\":[{\"sender\":{\"id\":\"1254477777772919\"},\"recipient\":{\"id\":\"17841405309211844\"},\"timestamp\":1796688000000,\"message\":{\"mid\":\"mid_fixture_message\",\"text\":\"Is the sample in stock?\"}}]}]}",
            "expected": {
              "proof": "signature",
              "event": null,
              "id": null,
              "account": null,
              "events": [
                {
                  "event": "message",
                  "id": "mid_fixture_message",
                  "account": "17841405309211844"
                }
              ]
            }
          }
        ],
        "types": [
          {
            "type": "message",
            "summary": "An Instagram user sent the professional account a message, or the account sent one."
          },
          {
            "type": "postback",
            "summary": "A person pressed a postback button on a message the account sent (messaging_postbacks)."
          }
        ]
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
    "credentials": {
      "access_token": {
        "type": "secret",
        "label": "Instagram User access token",
        "permissions": "Sends and reads messages as one Instagram professional account, with instagram_business_basic and instagram_business_manage_messages. A message can be sent only to a person who wrote to the account first, within the messaging window their action opened.",
        "fields": [
          {
            "id": "token",
            "label": "Access token",
            "secret": true,
            "help": "In the Meta App Dashboard, open Instagram, API setup with Instagram business login, and choose Generate token next to the account. That token is valid for 60 days. A token from the Business Login flow is valid for 1 hour until it is exchanged for a long-lived one."
          }
        ]
      },
      "app_secret": {
        "type": "secret",
        "label": "App secret",
        "permissions": "Proves a notification came from Meta. Grants no access to the Instagram account.",
        "fields": [
          {
            "id": "secret",
            "label": "App secret",
            "secret": true,
            "help": "The App Secret of your Meta app, from App settings, Basic, in the Meta App Dashboard. Meta signs every event notification with it."
          }
        ]
      }
    },
    "sources": {
      "credentials": {
        "read": "2026-12-11",
        "from": [
          "https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started",
          "https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api",
          "https://developers.facebook.com/documentation/instagram-platform/webhooks/setup"
        ]
      },
      "api": {
        "read": "2026-12-11",
        "from": [
          "https://developers.facebook.com/documentation/instagram-platform/reference/me",
          "https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started",
          "https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api"
        ]
      },
      "events": {
        "read": "2026-12-11",
        "from": [
          "https://developers.facebook.com/documentation/instagram-platform/webhooks/setup",
          "https://developers.facebook.com/documentation/instagram-platform/webhooks/examples",
          "https://developers.facebook.com/documentation/instagram-platform/webhooks/fields"
        ],
        "quote": "We sign all Event Notification payloads with a **SHA256** signature"
      },
      "channel": {
        "read": "2026-12-11",
        "from": [
          "https://developers.facebook.com/documentation/instagram-platform/webhooks/examples",
          "https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api",
          "https://developers.facebook.com/documentation/instagram-platform/webhooks/setup",
          "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api/sender-actions",
          "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api/button-template"
        ]
      }
    },
    "gaps": [
      {
        "surface": "api",
        "needs": "api.instagram_account_receipt",
        "detail": "The getting-started page shows the /me fields inside a data list, and the User reference describes them on the node itself. The check confirms the token is accepted and reads no account name until an owner-issued token shows which shape is returned."
      },
      {
        "surface": "channel",
        "needs": "channel.instagram_conversation_admission",
        "detail": "The package maps signed text and prepares replies for apps using Instagram Login. A live delivery, a reply receipt and a recipient check against the signed sender are pending. The Facebook Login and Unified Login setups use another host and are not described."
      },
      {
        "surface": "channel",
        "needs": "channel.instagram_media",
        "detail": "Attachments, reactions, postbacks and story replies are not mapped. A message without text is dropped."
      }
    ]
  }
} as const satisfies ServiceDefinition
