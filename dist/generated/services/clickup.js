export default {
    "format": 1,
    "id": "clickup",
    "name": "ClickUp",
    "reference": {
        "domain": "clickup.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.clickup.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developer.clickup.com/openapi/clickup-api-v2-reference.json",
                "document_operations": [
                    "GetAuthorizedUser"
                ],
                "base_url": "https://api.clickup.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    },
                    {
                        "credential": "api_app"
                    }
                ],
                "check": {
                    "request": "GET /api/v2/user",
                    "account": "{user.username}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Access to the Workspace. ClickUp ties a webhook to the user who creates it: if that user is disabled, the webhook stops triggering.",
                "setup": [
                    "ClickUp has no settings page for webhooks. One is created with a request to its API, POST https://api.clickup.com/api/v2/team/{team_id}/webhook, which is the CreateWebhook tool among this connection's API tools.",
                    "In that request, set endpoint to: {events_url}",
                    "Set events to the event names to receive, or to * for all of them. To watch one place only, give one of space_id, folder_id, list_id or task_id.",
                    "The answer carries the webhook's secret as webhook.secret. Copy it into the webhook secret box."
                ],
                "subscribe": {
                    "credential": "token",
                    "request": "POST /api/v2/team/{team_id}/webhook",
                    "inputs": [
                        {
                            "id": "team_id",
                            "label": "Workspace ID",
                            "help": "The Workspace the webhook is made in (a team in the API)."
                        }
                    ],
                    "body": {
                        "endpoint": "{events_url}",
                        "events": "{types}"
                    },
                    "secret": {
                        "from_response": "{webhook.secret}"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /api/v2/webhook/{subscription_id}",
                    "response_callback_url": "webhook.endpoint",
                    "response_events": "webhook.events",
                    "response_example": {
                        "source": "https://developer.clickup.com/openapi/clickup-api-v2-reference.json",
                        "request_url": "https://yourdomain.com/webhook",
                        "request_events": [
                            "taskCreated"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.clickup.com/api/v2/team/123/webhook",
                            "inputs": {
                                "team_id": "123"
                            },
                            "body": {
                                "endpoint": "https://yourdomain.com/webhook",
                                "events": [
                                    "taskCreated"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.clickup.com/api/v2/webhook/4b67ac88-e506-4a29-9d42-26e504e3435e"
                        },
                        "body": {
                            "id": "4b67ac88-e506-4a29-9d42-26e504e3435e",
                            "webhook": {
                                "id": "4b67ac88-e506-4a29-9d42-26e504e3435e",
                                "endpoint": "https://yourdomain.com/webhook",
                                "events": [
                                    "taskCreated"
                                ],
                                "secret": "fixture-signing-secret"
                            }
                        }
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.event}",
                "types": [
                    {
                        "type": "taskCreated",
                        "summary": "Triggered when a new task is created."
                    },
                    {
                        "type": "taskUpdated",
                        "summary": "Triggered when a task is updated. Adding an attachment to a task won't trigger the taskUpdated webhook, but uploading an attachment to a task comment will."
                    },
                    {
                        "type": "taskDeleted",
                        "summary": "Triggered when a task is deleted."
                    },
                    {
                        "type": "taskPriorityUpdated",
                        "summary": "Triggered when a task's priority is updated."
                    },
                    {
                        "type": "taskStatusUpdated",
                        "summary": "Triggered when a task's status is updated."
                    },
                    {
                        "type": "taskAssigneeUpdated",
                        "summary": "Triggered when an assignee is added or removed from a task."
                    },
                    {
                        "type": "taskDueDateUpdated",
                        "summary": "Triggered when a task's due date is updated."
                    },
                    {
                        "type": "taskTagUpdated",
                        "summary": "Triggered when a tag is added or removed from a task."
                    },
                    {
                        "type": "taskMoved",
                        "summary": "Triggered when a task is moved to a new List."
                    },
                    {
                        "type": "taskCommentPosted",
                        "summary": "Triggered when a comment is added to a task."
                    },
                    {
                        "type": "taskCommentUpdated",
                        "summary": "Triggered when an existing comment on a task is updated."
                    },
                    {
                        "type": "taskTimeEstimateUpdated",
                        "summary": "Triggered when a task's time estimate is added or updated."
                    },
                    {
                        "type": "taskTimeTrackedUpdated",
                        "summary": "Triggered when time tracked on a task is added, updated, or deleted."
                    },
                    {
                        "type": "listCreated",
                        "summary": "Triggered when a new List is created."
                    },
                    {
                        "type": "listUpdated",
                        "summary": "Triggered when an existing List is updated."
                    },
                    {
                        "type": "listDeleted",
                        "summary": "Triggered when a List is deleted."
                    },
                    {
                        "type": "folderCreated",
                        "summary": "Triggered when a new Folder is created."
                    },
                    {
                        "type": "folderUpdated",
                        "summary": "Triggered when an existing Folder is updated."
                    },
                    {
                        "type": "folderDeleted",
                        "summary": "Triggered when a Folder is deleted."
                    },
                    {
                        "type": "spaceCreated",
                        "summary": "Triggered when a new Space is created."
                    },
                    {
                        "type": "spaceUpdated",
                        "summary": "Triggered when an existing Space is updated."
                    },
                    {
                        "type": "spaceDeleted",
                        "summary": "Triggered when a Space is deleted."
                    },
                    {
                        "type": "goalCreated",
                        "summary": "Triggered when a new Goal is created."
                    },
                    {
                        "type": "goalUpdated",
                        "summary": "Triggered when an existing Goal is updated."
                    },
                    {
                        "type": "goalDeleted",
                        "summary": "Triggered when a Goal is deleted."
                    },
                    {
                        "type": "keyResultCreated",
                        "summary": "Triggered when a new Target is created."
                    },
                    {
                        "type": "keyResultUpdated",
                        "summary": "Triggered when an existing Target is updated."
                    },
                    {
                        "type": "keyResultDeleted",
                        "summary": "Triggered when a Target is deleted."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with ClickUp",
                "permissions": "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.",
                "discover": "https://mcp.clickup.com/mcp",
                "registration": "dynamic"
            },
            "token": {
                "type": "secret",
                "label": "Personal API token",
                "permissions": "The same access through the API that the person who generated the token has in ClickUp. The token never expires until it is regenerated. It works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "placeholder": "pk_xxxxxxxx",
                        "pattern": "^pk_",
                        "help": "Generate one in ClickUp under Settings, Apps, API Token. It begins with pk_. To create webhooks through the API the person needs access to the Workspace and the location watched."
                    }
                ]
            },
            "api_app": {
                "type": "oauth",
                "label": "Sign in with your ClickUp app",
                "permissions": "The same access through the API that the signed-in person has, in the Workspaces they authorize. ClickUp documents no scopes. The access token currently does not expire. This sign-in works on the API only.",
                "authorization_url": "https://app.clickup.com/api",
                "token_url": "https://api.clickup.com/api/v2/oauth/token",
                "scopes": [],
                "client": {
                    "setup": [
                        "Only a Workspace owner or admin can create an app. Click your avatar, choose Settings, then Apps in the sidebar.",
                        "Choose Create new app and enter an app name.",
                        "Add this redirect URL: {redirect_url}",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves an event came from ClickUp. Grants no access to ClickUp.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "ClickUp returns it as webhook.secret when the webhook is created. It is captured for you when the webhook is created through the API."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://clickup.com/",
                    "https://clickup.com/brand"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server-1",
                    "https://mcp.clickup.com/.well-known/oauth-protected-resource",
                    "https://mcp.clickup.com/.well-known/oauth-authorization-server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.clickup.com/docs/open-api-spec.md",
                    "https://developer.clickup.com/openapi/clickup-api-v2-reference.json",
                    "https://developer.clickup.com/docs/authentication"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.clickup.com/docs/authentication"
                ]
            },
            "api_app": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.clickup.com/docs/authentication"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.clickup.com/docs/webhooks",
                    "https://developer.clickup.com/docs/webhooksignature",
                    "https://developer.clickup.com/reference/createwebhook",
                    "https://developer.clickup.com/reference/createwebhook.md",
                    "https://developer.clickup.com/reference/deletewebhook",
                    "https://developer.clickup.com/reference/deletewebhook.md"
                ]
            }
        }
    }
};
