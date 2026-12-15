// Generated from catalog/services/discord.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "discord",
  "name": "Discord",
  "surfaces": {
    "webhook": {
      "setup": "import"
    },
    "channel": {
      "protocol": "discord-interactions",
      "apiBaseUrl": "https://discord.com/api/v10",
      "toleranceSeconds": 300,
      "maxReplyCharacters": 2000
    }
  },
  "reference": {
    "domain": "discord.com",
    "categories": [
      "messaging"
    ],
    "surfaces": {
      "api": {
        "type": "openapi",
        "description": "https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json",
        "document_base_url": "https://discord.com/api/v10",
        "document_operations": [
          "get_my_user"
        ],
        "base_url": "https://discord.com",
        "headers": {
          "User-Agent": "DiscordBot ({host_url}, {host_version})"
        },
        "accepts": [
          {
            "credential": "bot_token",
            "send": {
              "header": "Authorization",
              "value": "Bot {token}"
            }
          }
        ],
        "check": {
          "request": "GET /api/v10/users/@me",
          "account": "{username}"
        }
      },
      "events": {
        "by_hand": true,
        "accepts": [
          {
            "credential": "public_key"
          }
        ],
        "requires": "An application with an Interactions Endpoint URL that Discord can reach over HTTPS, and a slash command with a text option for people to write to the agent with. Discord sends interactions to that address instead of over the Gateway once it is saved.",
        "setup": [
          "Open your app in the Discord Developer Portal. On General Information, copy the Public Key.",
          "Enter this address in the Interactions Endpoint URL field on the same page and save: {events_url}",
          "Discord checks the address with a PING, and with requests signed wrongly on purpose; both are answered for you, and the address saves.",
          {
            "text": "Register a command people write to the agent with, such as /ask with one required text option (type 3), by POST /applications/{application.id}/commands with the bot token. Give it contexts [0, 1] so it works in servers and in a direct message with the bot.",
            "when": "always"
          },
          {
            "text": "Install the app to a server with an install link whose scope includes applications.commands, from the Installation page; add bot to the scopes, with the Send Messages permission, if the agent should also post buttons in the server's channels.",
            "when": "always"
          },
          {
            "text": "To let people use the command in a direct message with the bot, also turn on User Install on the Installation page.",
            "when": "always"
          }
        ],
        "verify": {
          "type": "ed25519",
          "encoding": "hex",
          "header": "X-Signature-Ed25519",
          "header_format": "{signature}",
          "signed_content": "{header.X-Signature-Timestamp}{body}",
          "timestamp": {
            "value": "{header.X-Signature-Timestamp}",
            "unit": "s",
            "tolerance_seconds": 300
          },
          "secret": {
            "decode": "hex"
          }
        },
        "subscribe": {
          "credential": "bot_token",
          "request": "PATCH /api/v10/applications/@me",
          "body": {
            "interactions_endpoint_url": "{events_url}"
          },
          "secret": {
            "held": true
          },
          "response_callback_url": "interactions_endpoint_url",
          "unsubscribe": "PATCH /api/v10/applications/@me",
          "unsubscribe_body": {
            "interactions_endpoint_url": null
          },
          "response_example": {
            "source": "https://docs.discord.com/developers/resources/application#edit-current-application",
            "request_url": "https://example.com/webhooks",
            "request_events": [],
            "request": {
              "method": "PATCH",
              "url": "https://discord.com/api/v10/applications/@me",
              "settings": {
                "host_url": "https://agents.example",
                "host_version": "1.0"
              },
              "body": {
                "interactions_endpoint_url": "https://example.com/webhooks"
              }
            },
            "cleanup_request": {
              "method": "PATCH",
              "url": "https://discord.com/api/v10/applications/@me",
              "body": {
                "interactions_endpoint_url": null
              }
            },
            "body": {
              "id": "1234567890123456789",
              "name": "Fixture",
              "interactions_endpoint_url": "https://example.com/webhooks"
            }
          }
        },
        "event_type": "{body.type}",
        "event_id": "{body.id}",
        "ignore_types": [
          "1"
        ],
        "types": [
          {
            "type": "2",
            "summary": "APPLICATION_COMMAND: a person used one of the app's commands."
          },
          {
            "type": "3",
            "summary": "MESSAGE_COMPONENT: a person used a component, such as a button or select menu, on one of the app's messages."
          },
          {
            "type": "4",
            "summary": "APPLICATION_COMMAND_AUTOCOMPLETE: a person is typing a command option that offers autocomplete."
          },
          {
            "type": "5",
            "summary": "MODAL_SUBMIT: a person submitted a modal the app showed."
          }
        ]
      },
      "channel": {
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
    "credentials": {
      "bot_token": {
        "type": "secret",
        "label": "Bot token",
        "permissions": "Acts as the app's bot user, with whatever permissions the bot was given in each server it was added to, and nothing else. It can read and write what those permissions allow, such as sending messages in channels the bot can see.",
        "fields": [
          {
            "id": "token",
            "label": "Bot token",
            "secret": true,
            "help": "In the Discord Developer Portal, open your app, then the Bot page; under Token, choose Reset Token to make a new one and copy it."
          }
        ]
      },
      "public_key": {
        "type": "secret",
        "label": "Application public key",
        "permissions": "Proves a request came from Discord. Grants no access to Discord.",
        "fields": [
          {
            "id": "public_key",
            "label": "Public key",
            "secret": true,
            "help": "Shown on your app's General Information page in the Discord Developer Portal, as Public Key, written in hex."
          }
        ]
      }
    },
    "sources": {
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://discord.com/",
          "https://discord.com/branding"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/reference.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/overview.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/quick-start/getting-started.mdx"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/reference.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/topics/opcodes-and-status-codes.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/resources/user.mdx"
        ]
      },
      "events": {
        "read": "2026-11-29",
        "from": [
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/overview.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/receiving-and-responding.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/events/webhook-events.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/application-commands.mdx"
        ]
      },
      "channel": {
        "read": "2026-12-07",
        "from": [
          "https://docs.discord.com/developers/resources/message#create-message",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/interactions/receiving-and-responding.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/resources/webhook.mdx",
          "https://raw.githubusercontent.com/discord/discord-api-docs/main/developers/resources/message.mdx",
          "https://docs.discord.com/developers/components/reference#button",
          "https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-interaction-callback-type",
          "https://docs.discord.com/developers/resources/application#edit-current-application",
          "https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
