// Generated from catalog/services/google-chat.yaml by bun run generate.
import type { ServiceDefinition } from "../../definition.js"

export default {
  "format": 1,
  "id": "google-chat",
  "name": "Google Chat",
  "surfaces": {
    "webhook": {
      "setup": "import"
    },
    "channel": {
      "protocol": "catalog",
      "maxReplyCharacters": 4000
    }
  },
  "reference": {
    "domain": "google.com",
    "categories": [
      "messaging"
    ],
    "surfaces": {
      "mcp": {
        "url": "https://chatmcp.googleapis.com/mcp/v1",
        "registration": "preregistered",
        "accepts": [
          {
            "credential": "sign_in"
          }
        ]
      },
      "api": {
        "type": "discovery",
        "description": "https://chat.googleapis.com/$discovery/rest?version=v1",
        "base_url": "https://chat.googleapis.com",
        "accepts": [
          {
            "credential": "api_sign_in"
          },
          {
            "credential": "service_account",
            "send": {
              "header": "Authorization",
              "value": "Bearer {access_token}"
            }
          }
        ],
        "check": {
          "request": "GET /v1/spaces"
        }
      },
      "events": {
        "by_hand": true,
        "accepts": [
          {
            "credential": "project_number"
          }
        ],
        "requires": "A Business or Enterprise Google Workspace account with access to Google Chat, and a Google Cloud project with the Google Chat API enabled, whose Chat app is not built as a Google Workspace add-on.",
        "setup": [
          "In the Google Cloud console, open the Google Chat API Configuration page and fill in the app name, avatar URL and description.",
          "Clear \"Build this Chat app as a Google Workspace add-on\" and confirm with Disable.",
          "Turn on Enable interactive features. This connection answers direct messages with the app only; messages in spaces and group conversations are not admitted.",
          "Under Connection settings, select HTTP endpoint URL and enter this address: {events_url}",
          "Under Authentication Audience, select Project Number, then save.",
          "Under Visibility, make the app available to the people who will write to it, then save. They find it in Google Chat under New chat, by its name.",
          "Enter the project's number (not its ID), shown on the project's dashboard in the Google Cloud console, in the box below and connect."
        ],
        "verify": {
          "type": "jwt",
          "header": "Authorization",
          "keys": "https://www.googleapis.com/service_accounts/v1/metadata/x509/chat@system.gserviceaccount.com",
          "keys_format": "x509",
          "algorithm": "RS256",
          "issuer": "chat@system.gserviceaccount.com",
          "audience": "{credential.project_number}",
          "skew_seconds": 300,
          "keys_max_age_seconds": 21600,
          "claims": {}
        },
        "event_type": "{body.type}",
        "occurred_at": {
          "value": "{body.eventTime}",
          "unit": "iso"
        },
        "types": [
          {
            "type": "MESSAGE",
            "summary": "A user messages the Chat app in a direct message, @mentions it in a space, uses one of its slash commands, or posts a link that matches its link preview pattern."
          },
          {
            "type": "ADDED_TO_SPACE",
            "summary": "A user adds the Chat app to a space, or an administrator installs it in direct message spaces."
          },
          {
            "type": "REMOVED_FROM_SPACE",
            "summary": "A user removes the Chat app from a space, or an administrator uninstalls it for a user."
          },
          {
            "type": "CARD_CLICKED",
            "summary": "A user clicks an interactive card or dialog element, such as a button."
          },
          {
            "type": "WIDGET_UPDATED",
            "summary": "A user updates a widget that has an associated action in a card message or dialog."
          },
          {
            "type": "APP_COMMAND",
            "summary": "A user runs an app command, including slash commands and quick commands."
          }
        ]
      },
      "channel": {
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
              "updateMask": "text,cards_v2"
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
    "credentials": {
      "sign_in": {
        "type": "oauth_discovered",
        "label": "Sign in with your Google Cloud OAuth client",
        "permissions": "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.",
        "discover": "https://chatmcp.googleapis.com/mcp/v1",
        "registration": "pre_registered",
        "client": {
          "setup": [
            "Open the Google Cloud console and select or create a project.",
            "Enable the Google Chat API (chat.googleapis.com) and the Chat MCP API (chatmcp.googleapis.com).",
            "To send messages, also configure a Chat app: on the Google Chat API Configuration page enter an app name, avatar URL and description, turn Enable interactive features off, and save.",
            "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). If the audience is External, add yourself as a test user.",
            "Under Data Access, add the scopes chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate and chat.users.spacesettings (each under https://www.googleapis.com/auth/).",
            "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
            "Add this authorized redirect URI: {redirect_url}",
            "Copy the client ID and secret into the boxes below."
          ]
        }
      },
      "api_sign_in": {
        "type": "oauth",
        "label": "Sign in with your Google Cloud OAuth app",
        "permissions": "Acts as the Google account that signs in, within the Chat scopes granted: view its conversations and spaces (chat.spaces.readonly), view their members (chat.memberships.readonly), see messages (chat.messages.readonly) and compose and send messages (chat.messages.create). Messages it sends show that person as the sender.",
        "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
        "token_url": "https://oauth2.googleapis.com/token",
        "client_auth": "client_secret_post",
        "authorization_params": {
          "access_type": "offline"
        },
        "scopes": [
          "https://www.googleapis.com/auth/chat.spaces.readonly",
          "https://www.googleapis.com/auth/chat.memberships.readonly",
          "https://www.googleapis.com/auth/chat.messages.readonly",
          "https://www.googleapis.com/auth/chat.messages.create"
        ],
        "client": {
          "setup": [
            "Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.",
            "Select the Web application application type.",
            "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.",
            "Copy the client ID and client secret into the boxes below."
          ]
        }
      },
      "project_number": {
        "type": "secret",
        "label": "Google Cloud project number",
        "permissions": "Says which Chat app a request from Google Chat is meant for: a token addressed to another project is refused. Grants no access to Google Chat.",
        "fields": [
          {
            "id": "project_number",
            "label": "Project number",
            "pattern": "^[0-9]{1,20}$",
            "placeholder": "1234567890",
            "help": "The number, not the ID, of the Google Cloud project whose Chat app sends to this address. The project's dashboard in the Google Cloud console shows it."
          }
        ]
      },
      "service_account": {
        "type": "jwt_bearer",
        "label": "Chat app service account key",
        "permissions": "Acts as the Chat app itself, with no person signing in (scope chat.bot): it can read and send messages in the spaces and direct messages the app is a member of. Messages it sends show the app as the sender.",
        "token_url": "https://oauth2.googleapis.com/token",
        "scopes": [
          "https://www.googleapis.com/auth/chat.bot"
        ],
        "client": {
          "setup": [
            "In the Google Cloud console, select the Chat app's project, open IAM & Admin, Service Accounts, and choose Create service account. Enter a name and finish; no role is needed.",
            "Open the service account, go to the Keys tab, choose Add key, Create new key, select JSON, and choose Create. The downloaded file is the only copy of the key.",
            "Enter the contents of the downloaded JSON key file below."
          ]
        }
      }
    },
    "gaps": [
      {
        "surface": "channel",
        "needs": "channel.google_chat_live_delivery_and_reply",
        "detail": "The project-number token is checked offline against a generated certificate, since Google publishes no signed sample. A live delivery and reply are pending. Only direct messages with the app are admitted, because the app cannot be told its own user id to recognise a mention. The endpoint-URL audience mode and apps built as Google Workspace add-ons are not described."
      }
    ],
    "sources": {
      "client_auth": {
        "read": "2026-12-12",
        "from": [
          "https://developers.google.com/identity/protocols/oauth2/web-server"
        ]
      },
      "brand": {
        "read": "2026-11-29",
        "from": [
          "https://workspace.google.com/intl/en/products/chat/",
          "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"
        ]
      },
      "mcp": {
        "read": "2026-11-29",
        "from": [
          "https://developers.google.com/workspace/chat/api/guides/configure-mcp-server",
          "https://chatmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"
        ]
      },
      "api": {
        "read": "2026-11-29",
        "from": [
          "https://chat.googleapis.com/$discovery/rest?version=v1",
          "https://www.googleapis.com/discovery/v1/apis?preferred=true",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create"
        ]
      },
      "credentials": {
        "read": "2026-11-29",
        "from": [
          "https://developers.google.com/identity/protocols/oauth2/web-server",
          "https://chat.googleapis.com/$discovery/rest?version=v1"
        ]
      },
      "project_number": {
        "read": "2026-12-12",
        "from": [
          "https://developers.google.com/workspace/chat/verify-requests-from-chat"
        ]
      },
      "service_account": {
        "read": "2026-12-12",
        "from": [
          "https://developers.google.com/workspace/chat/authenticate-authorize-chat-app",
          "https://developers.google.com/identity/protocols/oauth2/service-account",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create"
        ]
      },
      "events": {
        "read": "2026-12-12",
        "from": [
          "https://developers.google.com/workspace/chat/verify-requests-from-chat",
          "https://www.googleapis.com/service_accounts/v1/metadata/x509/chat@system.gserviceaccount.com",
          "https://developers.google.com/workspace/chat/configure-chat-api",
          "https://developers.google.com/workspace/chat/receive-respond-interactions",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/Event",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/EventType"
        ]
      },
      "channel": {
        "read": "2026-12-12",
        "from": [
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/Event",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/User",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.members/get",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create",
          "https://developers.google.com/workspace/chat/create-messages",
          "https://github.com/googleworkspace/google-chat-samples/blob/main/apps-script/schedule-meetings/Code.js",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/cards#buttonlist",
          "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/patch",
          "https://developers.google.com/workspace/chat/receive-respond-interactions"
        ]
      }
    }
  }
} as const satisfies ServiceDefinition
