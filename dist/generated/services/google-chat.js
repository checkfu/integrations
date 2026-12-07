export default {
    "format": 1,
    "id": "google-chat",
    "name": "Google Chat",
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
                    }
                ],
                "check": {
                    "request": "GET /v1/spaces"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "audience"
                    }
                ],
                "requires": "A Business or Enterprise Google Workspace account with access to Google Chat, and a Google Cloud project with the Google Chat API enabled, whose Chat app is built as a Google Workspace add-on.",
                "setup": [
                    "In the Google Cloud console, open the Google Chat API Configuration page and fill in the app name, avatar URL and description.",
                    "Keep \"Build this Chat app as a Google Workspace add-on\" selected.",
                    "Turn on Enable interactive features, and under Functionality select Join spaces and group conversations if the app should work in spaces.",
                    "Under Connection settings, select HTTP endpoint URL and enter this address: {events_url}",
                    "Save, then copy the Service account email from Connection settings.",
                    "Enter the same address and the service account email in the boxes below and connect."
                ],
                "by_hand": true,
                "verify": {
                    "type": "jwt",
                    "header": "Authorization",
                    "keys": "https://www.googleapis.com/oauth2/v3/certs",
                    "algorithm": "RS256",
                    "issuer": "https://accounts.google.com",
                    "more_issuers": [
                        "accounts.google.com"
                    ],
                    "claims": {
                        "email": "{credential.service_account}",
                        "email_verified": true
                    }
                },
                "type_from_key": {
                    "in": "body.chat",
                    "keys": [
                        "messagePayload",
                        "addedToSpacePayload",
                        "removedFromSpacePayload",
                        "buttonClickedPayload",
                        "widgetUpdatedPayload",
                        "appCommandPayload"
                    ]
                },
                "occurred_at": {
                    "value": "{body.chat.eventTime}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "messagePayload",
                        "summary": "The payload that Chat apps receive from a Message trigger, when a user sends a message to the Chat app or @mentions it in a space."
                    },
                    {
                        "type": "addedToSpacePayload",
                        "summary": "The payload that Chat apps receive from an Added to space trigger, when a user adds the Chat app to a space or installs it for 1:1 messages."
                    },
                    {
                        "type": "removedFromSpacePayload",
                        "summary": "The payload that Chat apps receive from a Removed from space trigger, when a user uninstalls or removes the Chat app from a space."
                    },
                    {
                        "type": "buttonClickedPayload",
                        "summary": "The payload that Chat apps receive when users click a button from a message or card."
                    },
                    {
                        "type": "widgetUpdatedPayload",
                        "summary": "The payload that Chat apps receive when users type text into the multiselect menu of a selectionInput widget."
                    },
                    {
                        "type": "appCommandPayload",
                        "summary": "The payload that Chat apps receive when a user uses a command from the Chat app."
                    }
                ]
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
            "audience": {
                "type": "secret",
                "label": "Chat app endpoint and service account",
                "permissions": "Says which Chat app a request from Google Chat is meant for: a token addressed to another endpoint, or naming another project's service account, is refused. Grants no access to Google Chat.",
                "fields": [
                    {
                        "id": "audience",
                        "label": "HTTP endpoint URL",
                        "secret": true,
                        "placeholder": "https://example.com/app/",
                        "help": "The same address you entered as the HTTP endpoint URL under Connection settings, exactly as entered."
                    },
                    {
                        "id": "service_account",
                        "label": "Service account email",
                        "pattern": "^service-[0-9]+@gcp-sa-gsuiteaddons\\.iam\\.gserviceaccount\\.com$",
                        "placeholder": "service-1234567890@gcp-sa-gsuiteaddons.iam.gserviceaccount.com",
                        "help": "The Service account email shown under Interactive features, Connection settings on the Google Chat API Configuration page."
                    }
                ]
            }
        },
        "sources": {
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
            "audience": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/chat/verify-requests-from-chat"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/chat/verify-requests-from-chat",
                    "https://developers.google.com/identity/openid-connect/openid-connect",
                    "https://accounts.google.com/.well-known/openid-configuration",
                    "https://developers.google.com/workspace/chat/configure-chat-api",
                    "https://developers.google.com/workspace/chat/receive-respond-interactions",
                    "https://developers.google.com/workspace/add-ons/concepts/event-objects"
                ]
            },
            "channel": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create",
                    "https://developers.google.com/workspace/chat/receive-respond-interactions",
                    "https://chat.googleapis.com/$discovery/rest?version=v1"
                ]
            }
        }
    }
};
