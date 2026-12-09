export default {
    "format": 1,
    "id": "todoist",
    "name": "Todoist",
    "reference": {
        "domain": "todoist.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://ai.todoist.net/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developer.todoist.com/openapi.json",
                "document_operations": [
                    "user_info_api_v1_user_get"
                ],
                "base_url": "https://api.todoist.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /api/v1/user",
                    "account": "{full_name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "client_secret"
                    }
                ],
                "requires": "A Todoist app of your own, and its owner's sign-in with it. Webhooks are sent for a user only after that user completes the app's OAuth flow, and not by default for the app's creator: to receive your own events, complete the sign-in with your own account.",
                "setup": [
                    "In the App Management Console, open your app and set its webhook callback URL to {events_url}. Todoist allows only HTTPS addresses without a port.",
                    "Choose the event types to receive there, and set the webhook version.",
                    "Copy the app's client secret into this connection. Todoist signs deliveries with it.",
                    "Complete the app's OAuth sign-in with each account whose events you want. Webhooks are activated for a user when that user completes the flow."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-Todoist-Hmac-SHA256",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.event_name}",
                "event_id": "{header.X-Todoist-Delivery-ID}",
                "occurred_at": {
                    "value": "{body.triggered_at}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "item:added",
                        "summary": "A task is added."
                    },
                    {
                        "type": "item:updated",
                        "summary": "A task is updated."
                    },
                    {
                        "type": "item:deleted",
                        "summary": "A task is deleted."
                    },
                    {
                        "type": "item:completed",
                        "summary": "A task is completed."
                    },
                    {
                        "type": "item:uncompleted",
                        "summary": "A task is uncompleted."
                    },
                    {
                        "type": "note:added",
                        "summary": "A comment is added."
                    },
                    {
                        "type": "note:updated",
                        "summary": "A comment is updated."
                    },
                    {
                        "type": "note:deleted",
                        "summary": "A comment is deleted."
                    },
                    {
                        "type": "project:added",
                        "summary": "A project is added."
                    },
                    {
                        "type": "project:updated",
                        "summary": "A project is updated."
                    },
                    {
                        "type": "project:deleted",
                        "summary": "A project is deleted."
                    },
                    {
                        "type": "project:archived",
                        "summary": "A project is archived."
                    },
                    {
                        "type": "project:unarchived",
                        "summary": "A project is unarchived."
                    },
                    {
                        "type": "section:added",
                        "summary": "A section is added."
                    },
                    {
                        "type": "section:updated",
                        "summary": "A section is updated."
                    },
                    {
                        "type": "section:deleted",
                        "summary": "A section is deleted."
                    },
                    {
                        "type": "section:archived",
                        "summary": "A section is archived."
                    },
                    {
                        "type": "section:unarchived",
                        "summary": "A section is unarchived."
                    },
                    {
                        "type": "label:added",
                        "summary": "A label is added."
                    },
                    {
                        "type": "label:updated",
                        "summary": "A label is updated."
                    },
                    {
                        "type": "label:deleted",
                        "summary": "A label is deleted."
                    },
                    {
                        "type": "filter:added",
                        "summary": "A filter is added."
                    },
                    {
                        "type": "filter:updated",
                        "summary": "A filter is updated."
                    },
                    {
                        "type": "filter:deleted",
                        "summary": "A filter is deleted."
                    },
                    {
                        "type": "reminder:fired",
                        "summary": "A reminder fires. Sent only when the notified user's personal plan allows it, not a workspace plan; reminders processed more than 50 minutes late are dropped without an event."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Todoist",
                "permissions": "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://ai.todoist.net/mcp"
            },
            "token": {
                "type": "secret",
                "label": "Personal API token",
                "permissions": "Everything the token's owner can see and do in Todoist through the API. The token is long-lived and works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "help": "Copy it from the Developer tab of Todoist's integrations settings (app.todoist.com/app/settings/integrations/developer)."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Todoist app",
                "permissions": "What the scopes granted to the app allow, for the signed-in person: reading and changing tasks, projects, labels and filters, and deleting tasks, labels, filters and projects. The pass lasts one hour and is renewed for you. It works on the API only.",
                "authorization_url": "https://app.todoist.com/oauth/authorize",
                "token_url": "https://api.todoist.com/oauth/access_token",
                "scopes": [
                    "data:read_write",
                    "data:delete",
                    "project:delete"
                ],
                "scope_separator": ",",
                "client": {
                    "setup": [
                        "Open Todoist's App Management Console at app.todoist.com/app/settings/integrations/app-management and create an app.",
                        "Add this OAuth redirect URL to the app: {redirect_url}",
                        "Leave refresh tokens enabled, which is the default for new apps, so that access tokens last one hour and are renewed.",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                },
                "refresh": {
                    "rotates": true,
                    "default_lifetime_seconds": 3600
                }
            },
            "client_secret": {
                "type": "secret",
                "label": "App client secret",
                "permissions": "Proves a webhook delivery came from Todoist. Grants no access to Todoist by itself.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Client secret of your Todoist app",
                        "secret": true,
                        "help": "Shown in the App Management Console on your app's page. Todoist signs every delivery with it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.todoist.com/api/v1",
                    "https://www.todoist.com/pricing",
                    "https://www.todoist.com/press",
                    "https://www.todoist.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.todoist.com/api/v1/authorization.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.todoist.com/api/v1/todoist-mcp.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.todoist.com/openapi.json",
                    "https://developer.todoist.com/api/v1/user.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.todoist.com/api/v1/webhooks.md"
                ]
            }
        }
    }
};
