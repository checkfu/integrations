export default {
    "format": 1,
    "id": "helpscout",
    "name": "Help Scout",
    "reference": {
        "domain": "helpscout.com",
        "categories": [
            "customer-support"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.helpscout.net/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://api.helpscout.net",
                "accepts": [
                    {
                        "credential": "oauth_app"
                    },
                    {
                        "credential": "app_credentials"
                    }
                ],
                "check": {
                    "request": "GET /v2/users/me",
                    "name": "email"
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /v2/users/me",
                        "summary": "Retrieve information about the authenticated user."
                    },
                    {
                        "name": "create_webhook",
                        "request": "POST /v2/webhooks",
                        "summary": "Create a webhook. Body: url, events and secret (at most 40 characters) are required; notification, label, payloadVersion (V2 or V3) and mailboxIds are optional.",
                        "input": {
                            "url": {
                                "type": "string",
                                "required": true,
                                "description": "The address the webhook delivers to."
                            },
                            "events": {
                                "type": "array",
                                "required": true,
                                "description": "The events to deliver."
                            },
                            "secret": {
                                "type": "string",
                                "required": true,
                                "description": "The secret the deliveries are signed with, at most 40 characters."
                            },
                            "notification": {
                                "type": "boolean",
                                "description": "Whether this is a notification webhook."
                            },
                            "label": {
                                "type": "string",
                                "description": "A label for the webhook."
                            },
                            "payloadVersion": {
                                "type": "string",
                                "description": "The payload version.",
                                "enum": [
                                    "V2",
                                    "V3"
                                ]
                            },
                            "mailboxIds": {
                                "type": "array",
                                "description": "The mailboxes the webhook is for."
                            }
                        }
                    },
                    {
                        "name": "delete_webhook",
                        "request": "DELETE /v2/webhooks/{webhookId}",
                        "summary": "Delete a webhook.",
                        "input": {}
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "setup": [
                    "In Help Scout, choose the gear icon (Settings), then Workspace, then Apps, and open the Webhooks app.",
                    "Set the callback URL to {events_url}.",
                    "Choose a secret key and the events to send, then save.",
                    "Copy the same secret key into the box below."
                ],
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "base64",
                    "header": "X-HelpScout-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.X-HelpScout-Event}",
                "types": [
                    {
                        "type": "convo.assigned",
                        "summary": "Conversation assigned."
                    },
                    {
                        "type": "convo.created",
                        "summary": "Conversation created."
                    },
                    {
                        "type": "convo.ai-answers.created",
                        "summary": "Conversation created (AI Answers)."
                    },
                    {
                        "type": "convo.deleted",
                        "summary": "Conversation deleted."
                    },
                    {
                        "type": "convo.merged",
                        "summary": "Conversation merged."
                    },
                    {
                        "type": "convo.moved",
                        "summary": "Conversation moved."
                    },
                    {
                        "type": "convo.status",
                        "summary": "Conversation status updated."
                    },
                    {
                        "type": "convo.tags",
                        "summary": "Conversation tags updated."
                    },
                    {
                        "type": "convo.custom-fields",
                        "summary": "Conversation custom fields updated."
                    },
                    {
                        "type": "convo.customer.reply.created",
                        "summary": "Customer reply on a conversation."
                    },
                    {
                        "type": "convo.agent.reply.created",
                        "summary": "Agent reply on a conversation; only returns data for user-generated threads."
                    },
                    {
                        "type": "convo.note.created",
                        "summary": "Note created on a conversation."
                    },
                    {
                        "type": "customer.created",
                        "summary": "Customer created; not filterable by inbox, it fires for all customers created globally."
                    },
                    {
                        "type": "customer.updated",
                        "summary": "Customer updated."
                    },
                    {
                        "type": "customer.deleted",
                        "summary": "Customer deleted."
                    },
                    {
                        "type": "satisfaction.ratings",
                        "summary": "Rating received."
                    },
                    {
                        "type": "beacon.chat.created",
                        "summary": "Beacon chat created."
                    },
                    {
                        "type": "beacon.chat.customer.replied",
                        "summary": "Customer replied in a Beacon chat."
                    },
                    {
                        "type": "beacon.chat.agent.replied",
                        "summary": "Agent replied in a Beacon chat."
                    },
                    {
                        "type": "beacon.chat.assigned",
                        "summary": "Beacon chat assigned."
                    },
                    {
                        "type": "beacon.chat.ended",
                        "summary": "Beacon chat ended."
                    },
                    {
                        "type": "tag.created",
                        "summary": "Tag created."
                    },
                    {
                        "type": "tag.updated",
                        "summary": "Tag updated."
                    },
                    {
                        "type": "tag.deleted",
                        "summary": "Tag deleted."
                    },
                    {
                        "type": "message.survey.response.received",
                        "summary": "Survey response received."
                    },
                    {
                        "type": "organization.created",
                        "summary": "Organization created."
                    },
                    {
                        "type": "organization.updated",
                        "summary": "Organization updated."
                    },
                    {
                        "type": "organization.deleted",
                        "summary": "Organization deleted."
                    },
                    {
                        "type": "user.status.changed",
                        "summary": "User status changed."
                    }
                ]
            }
        },
        "credentials": {
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with Help Scout, using your own Help Scout app",
                "permissions": "What the Help Scout user who approves the app can do in the Mailbox API: the app acts as that user.",
                "authorization_url": "https://secure.helpscout.net/authentication/authorizeClientApplication",
                "token_url": "https://api.helpscout.net/v2/oauth2/token",
                "scopes": [],
                "client": {
                    "setup": [
                        "In Help Scout, open Your Profile, then My apps, and choose Create My App.",
                        "Set the Redirection URL to this address: {redirect_url}",
                        "Copy the app ID (client ID) and app secret into the boxes below."
                    ]
                }
            },
            "app_credentials": {
                "type": "client_credentials",
                "label": "Sign in as your own Help Scout app",
                "permissions": "What the Help Scout app is allowed to do in the Mailbox API, with no person approving it. Help Scout describes this flow as meant for internal integrations.",
                "token_url": "https://api.helpscout.net/v2/oauth2/token",
                "scopes": [],
                "client": {
                    "setup": [
                        "In Help Scout, open Your Profile, then My apps, and choose Create My App.",
                        "Help Scout asks for a Redirection URL; if you only use this sign-in, a placeholder address is accepted.",
                        "Copy the app ID (client ID) and app secret into the boxes below."
                    ]
                }
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "Sign in with Help Scout (MCP server)",
                "permissions": "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.",
                "discover": "https://mcp.helpscout.net/mcp",
                "registration": "dynamic"
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret key",
                "permissions": "Proves an event came from Help Scout. Grants no access to Help Scout.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret key",
                        "secret": true,
                        "help": "The secret key set on the webhook in Help Scout; the same value signs every delivery."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.helpscout.com/",
                    "https://docs.helpscout.com/",
                    "https://developer.helpscout.com/",
                    "https://status.helpscout.com/",
                    "https://www.helpscout.com/pricing/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.helpscout.com/mailbox-api/overview/authentication/",
                    "https://docs.helpscout.com/article/1779-connect-your-ai-agent-with-help-scout-to-search-conversations-and-pull-reports"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.helpscout.com/mailbox-api/",
                    "https://developer.helpscout.com/mailbox-api/endpoints/users/me/",
                    "https://developer.helpscout.com/mailbox-api/endpoints/webhooks/create/",
                    "https://developer.helpscout.com/mailbox-api/endpoints/webhooks/delete/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.helpscout.com/webhooks/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.helpscout.com/article/1779-connect-your-ai-agent-with-help-scout-to-search-conversations-and-pull-reports"
                ]
            }
        }
    }
};
