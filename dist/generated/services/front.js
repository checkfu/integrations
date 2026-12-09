export default {
    "format": 1,
    "id": "front",
    "name": "Front",
    "reference": {
        "domain": "frontapp.com",
        "categories": [
            "customer-support"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.frontapp.com/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/frontapp/front-api-specs/main/core-api/core-api.json",
                "document_operations": [
                    "api_token_details"
                ],
                "base_url": "https://api2.frontapp.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "api_oauth"
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "name": "name"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_key"
                    }
                ],
                "requires": "A company admin, who creates an app in Front's Developers area and adds the Webhook feature to it.",
                "setup": [
                    "In Front, open Settings, then Company, then Developers, and create an app (or open yours).",
                    "On the Features tab choose Add feature, then Webhook.",
                    "Set the Webhook URL to {events_url}. Front sends a validation request when it is saved, and the change cannot be saved if the validation fails.",
                    "Select the events to subscribe to and save.",
                    "Copy the webhook's token into the box below."
                ],
                "handshake": {
                    "when": {
                        "values": {
                            "{body.type}": "sync"
                        }
                    },
                    "verify": true,
                    "respond": {
                        "status": 200,
                        "headers": {
                            "Content-Type": "application/json"
                        },
                        "body": "{\"challenge\":\"{header.x-front-challenge}\"}"
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "x-front-signature",
                    "header_format": "{signature}",
                    "signed_content": "{header.x-front-request-timestamp}:{body}"
                },
                "event_type": "{body.type}",
                "by_hand": true,
                "types": [
                    {
                        "type": "inbound_received",
                        "summary": "Inbound messages."
                    },
                    {
                        "type": "conversation_moved",
                        "summary": "Conversation moved."
                    },
                    {
                        "type": "outbound_sent",
                        "summary": "Outbound messages."
                    },
                    {
                        "type": "message_delivery_failed",
                        "summary": "Message delivery failed."
                    },
                    {
                        "type": "conversation_archived",
                        "summary": "Conversation archived."
                    },
                    {
                        "type": "conversation_reopened",
                        "summary": "Conversation reopened."
                    },
                    {
                        "type": "conversation_deleted",
                        "summary": "Conversation deleted."
                    },
                    {
                        "type": "conversation_restored",
                        "summary": "Conversation restored."
                    },
                    {
                        "type": "conversation_snoozed",
                        "summary": "Conversation snoozed."
                    },
                    {
                        "type": "conversation_snooze_expired",
                        "summary": "Snooze expired."
                    },
                    {
                        "type": "new_comment_added",
                        "summary": "Comment added."
                    },
                    {
                        "type": "assignee_changed",
                        "summary": "Assignee changed."
                    },
                    {
                        "type": "tag_added",
                        "summary": "Tag added."
                    },
                    {
                        "type": "tag_removed",
                        "summary": "Tag removed."
                    },
                    {
                        "type": "link_added",
                        "summary": "Link added."
                    },
                    {
                        "type": "link_removed",
                        "summary": "Link removed."
                    }
                ]
            }
        },
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Front API token",
                "permissions": "What the token's scopes allow on Front's Core API, at company level and not for one teammate: features, namespaces (global, shared, private) and permissions (read, write, delete, send) chosen when the token was created. Does not work on the MCP server.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "In Front, open Settings, then Developers, then the API Tokens tab, and create an API token. Only an admin can. Copy it at once, it is not shown again."
                    }
                ]
            },
            "api_oauth": {
                "type": "oauth",
                "label": "Sign in with Front, using your own Front app",
                "permissions": "What the app's OAuth feature was set up to allow on Front's Core API (its features, namespaces and permissions), for the Front company of the admin who authorizes it. Access tokens last 60 minutes; refresh tokens six months.",
                "authorization_url": "https://app.frontapp.com/oauth/authorize",
                "token_url": "https://app.frontapp.com/oauth/token",
                "client_auth": "client_secret_basic",
                "scopes": [],
                "refresh": {
                    "default_lifetime_seconds": 3600
                },
                "client": {
                    "setup": [
                        "In Front, open Settings, then Company, then Developers, and choose Create app (company admins only).",
                        "On the app's Features tab choose Add feature, then OAuth, then Enable OAuth.",
                        "Under Add Redirect URL, add this address: {redirect_url}",
                        "Choose the features, namespaces and permissions the token needs, then save.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "mcp_oauth": {
                "type": "oauth",
                "label": "Sign in with Front, using your own Front app (MCP server)",
                "permissions": "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.",
                "authorization_url": "https://app.frontapp.com/oauth/authorize",
                "token_url": "https://app.frontapp.com/oauth/token",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "feature:mcp"
                ],
                "client": {
                    "setup": [
                        "In Front, open Settings, then Company, then Developer, and create an app.",
                        "Add the Front MCP feature to the app and note its client ID and client secret.",
                        "Add this redirect URL: {redirect_url}",
                        "Request only the resource permissions the use needs.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "webhook_key": {
                "type": "secret",
                "label": "Application webhook signing key",
                "permissions": "Proves an event came from Front. Grants no access to Front.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Application webhook token",
                        "secret": true,
                        "help": "The token of the application webhook's configuration, which Front's page names as the key for the signature."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://front.com",
                    "https://front.com/pricing",
                    "https://front.com/about",
                    "https://dev.frontapp.com/docs/welcome"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://dev.frontapp.com/docs/authentication",
                    "https://dev.frontapp.com/docs/oauth",
                    "https://dev.frontapp.com/docs/create-and-manage-apps.md",
                    "https://dev.frontapp.com/docs/create-and-revoke-api-tokens.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/frontapp/front-api-specs/main/core-api/core-api.json",
                    "https://dev.frontapp.com/docs/base-url.md",
                    "https://dev.frontapp.com/reference/api-token-details.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://dev.frontapp.com/docs/webhooks-1.md",
                    "https://dev.frontapp.com/docs/application-webhooks.md",
                    "https://dev.frontapp.com/docs/rule-webhooks.md",
                    "https://dev.frontapp.com/docs/create-and-manage-apps.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://dev.frontapp.com/docs/mcp-server",
                    "https://dev.frontapp.com/docs/oauth"
                ]
            }
        }
    }
};
