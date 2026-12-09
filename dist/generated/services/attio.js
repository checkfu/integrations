export default {
    "format": 1,
    "id": "attio",
    "name": "Attio",
    "reference": {
        "domain": "attio.com",
        "categories": [
            "crm"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.attio.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://api.attio.com/openapi/api",
                "document_operations": [
                    "get_v2_self"
                ],
                "base_url": "https://api.attio.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "refused": [
                    {
                        "status": 200,
                        "where": {
                            "active": false
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/self",
                    "expect": {
                        "active": true
                    },
                    "account": "{workspace_name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /v2/webhooks",
                    "require_events": true,
                    "types_as": {
                        "item_field": "event_type"
                    },
                    "body": {
                        "data": {
                            "target_url": "{events_url}",
                            "subscriptions": "{types}"
                        }
                    },
                    "secret": {
                        "from_response": "{data.secret}"
                    },
                    "id": "{data.id.webhook_id}",
                    "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
                    "expect": {
                        "data.status": "active"
                    },
                    "response_callback_url": "data.target_url",
                    "response_events": "data.subscriptions",
                    "response_events_format": {
                        "item_field": "event_type"
                    },
                    "response_example": {
                        "source": "https://docs.attio.com/rest-api/endpoint-reference/webhooks/create-a-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "note.created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.attio.com/v2/webhooks",
                            "body": {
                                "data": {
                                    "target_url": "https://example.com/webhooks",
                                    "subscriptions": [
                                        {
                                            "event_type": "note.created"
                                        }
                                    ]
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.attio.com/v2/webhooks/23e42eaf-323a-41da-b5bb-fd67eebda553"
                        },
                        "body": {
                            "data": {
                                "id": {
                                    "workspace_id": "14beef7a-99f7-4534-a87e-70b564330a4c",
                                    "webhook_id": "23e42eaf-323a-41da-b5bb-fd67eebda553"
                                },
                                "target_url": "https://example.com/webhooks",
                                "subscriptions": [
                                    {
                                        "event_type": "note.created",
                                        "filter": null
                                    }
                                ],
                                "status": "active",
                                "secret": "fixture-webhook-signing-secret"
                            }
                        }
                    }
                },
                "setup": [
                    "In the developer settings page of your Attio workspace, open an integration and create a webhook.",
                    "Target URL: {events_url}",
                    "Choose the event types to send.",
                    "Copy the webhook's secret into the box below. Attio shows it in the developer settings page and in the response when the webhook is created."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Attio-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.events",
                "event_type": "{event.event_type}",
                "event_id": "{header.Idempotency-Key}",
                "types": [
                    {
                        "type": "activity.created",
                        "summary": "This event is fired whenever an activity is created."
                    },
                    {
                        "type": "activity.updated",
                        "summary": "This event is fired whenever an activity is updated (e.g. when it is renamed)."
                    },
                    {
                        "type": "activity.deleted",
                        "summary": "This event is fired whenever an activity is deleted."
                    },
                    {
                        "type": "activity-attribute.created",
                        "summary": "This event is fired whenever an activity attribute is created."
                    },
                    {
                        "type": "activity-attribute.updated",
                        "summary": "This event is fired whenever an activity attribute is updated."
                    },
                    {
                        "type": "activity-record.created",
                        "summary": "This event is fired whenever an activity record is created."
                    },
                    {
                        "type": "activity-record.deleted",
                        "summary": "This event is fired whenever an activity record is deleted."
                    },
                    {
                        "type": "call-recording.created",
                        "summary": "This event fires once a call recording has finished processing."
                    },
                    {
                        "type": "comment.created",
                        "summary": "This event is fired whenever a comment is created."
                    },
                    {
                        "type": "comment.resolved",
                        "summary": "This event is fired whenever a comment is resolved."
                    },
                    {
                        "type": "comment.unresolved",
                        "summary": "This event is fired whenever a comment is un-resolved."
                    },
                    {
                        "type": "comment.deleted",
                        "summary": "This event is fired whenever a comment is deleted."
                    },
                    {
                        "type": "list.created",
                        "summary": "This event is fired whenever a list is created."
                    },
                    {
                        "type": "list.updated",
                        "summary": "This event is fired whenever a list is updated (e.g. when changing the name or icon of the list)."
                    },
                    {
                        "type": "list.deleted",
                        "summary": "This event is fired whenever a list is deleted."
                    },
                    {
                        "type": "list-attribute.created",
                        "summary": "This event is fired whenever a list attribute is created."
                    },
                    {
                        "type": "list-attribute.updated",
                        "summary": "This event is fired whenever a list attribute is updated."
                    },
                    {
                        "type": "list-entry.created",
                        "summary": "This event is fired whenever a list entry is created (i.e. when a record is added to a list)."
                    },
                    {
                        "type": "list-entry.updated",
                        "summary": "This event is fired whenever an existing list entry is updated."
                    },
                    {
                        "type": "list-entry.deleted",
                        "summary": "This event is fired whenever a list entry is deleted (i.e. when a record is removed from a list)."
                    },
                    {
                        "type": "object-attribute.created",
                        "summary": "This event is fired whenever an object attribute is created."
                    },
                    {
                        "type": "object-attribute.updated",
                        "summary": "This event is fired whenever an object attribute is updated."
                    },
                    {
                        "type": "note.created",
                        "summary": "This event is fired whenever a note is created."
                    },
                    {
                        "type": "note.updated",
                        "summary": "This event is fired whenever the title of a note is modified. Body updates do not trigger it."
                    },
                    {
                        "type": "note.deleted",
                        "summary": "This event is fired whenever a note is deleted."
                    },
                    {
                        "type": "note-content.updated",
                        "summary": "This event is fired whenever the content (body) of a note is updated."
                    },
                    {
                        "type": "record.created",
                        "summary": "This event is fired whenever a record is created."
                    },
                    {
                        "type": "record.merged",
                        "summary": "This event is fired whenever two records are merged together."
                    },
                    {
                        "type": "record.updated",
                        "summary": "This event is fired whenever an attribute on a record is updated."
                    },
                    {
                        "type": "record.deleted",
                        "summary": "This event is fired whenever a record is deleted."
                    },
                    {
                        "type": "task.created",
                        "summary": "This event is fired whenever a task is created."
                    },
                    {
                        "type": "task.updated",
                        "summary": "This event is fired whenever a task is updated (e.g. the assignees or deadline are changed)."
                    },
                    {
                        "type": "task.deleted",
                        "summary": "This event is fired whenever a task is deleted."
                    },
                    {
                        "type": "workspace-member.created",
                        "summary": "This event is fired whenever a workspace member is added to the workspace."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Attio",
                "permissions": "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.",
                "discover": "https://mcp.attio.com/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "Attio API key",
                "permissions": "Whatever the scopes chosen when the key was created allow, in the one Attio workspace the key belongs to. This key works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate one in the developer settings of your Attio workspace and give it the scopes the agent needs, including webhook read-write if webhooks are to be created through the API."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Attio app",
                "permissions": "What the scopes chosen for your app allow, in the workspace that approves it. This sign-in works on the API only.",
                "authorization_url": "https://app.attio.com/authorize",
                "token_url": "https://app.attio.com/oauth/token",
                "scopes": [
                    "user_management:read",
                    "record_permission:read-write",
                    "object_configuration:read",
                    "list_entry:read-write",
                    "list_configuration:read",
                    "comment:read-write",
                    "task:read-write",
                    "note:read-write",
                    "webhook:read-write"
                ],
                "client": {
                    "setup": [
                        "Open the developer console at https://build.attio.com and choose New app in the sidebar.",
                        "Enter a name and a slug for the app, then create it.",
                        "On the OAuth tab, turn on OAuth 2.0.",
                        "Add this address as a redirect URI on the OAuth tab: {redirect_url}",
                        "On the Scopes tab, choose the scopes listed for this sign-in.",
                        "Copy the client ID and client secret from the OAuth tab into the boxes below."
                    ]
                }
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Attio. Grants no access to Attio.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "Shown in the developer settings page and in the response when the webhook is created."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://attio.com/llms.txt",
                    "https://attio.com/brand",
                    "https://attio.com/pricing.md",
                    "https://status.attio.com/",
                    "https://docs.attio.com/docs/overview.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.attio.com/mcp/overview.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.attio.com/rest-api/endpoint-reference/openapi.md",
                    "https://api.attio.com/openapi/api",
                    "https://docs.attio.com/rest-api/endpoint-reference/meta/identify.md",
                    "https://docs.attio.com/rest-api/guides/authentication.md"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.attio.com/rest-api/tutorials/connect-an-app-through-oauth.md",
                    "https://docs.attio.com/rest-api/guides/authentication.md",
                    "https://api.attio.com/openapi/api"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.attio.com/rest-api/guides/webhooks.md",
                    "https://docs.attio.com/rest-api/endpoint-reference/webhooks/create-a-webhook.md",
                    "https://api.attio.com/openapi/webhooks",
                    "https://docs.attio.com/rest-api/endpoint-reference/webhooks/delete-a-webhook.md"
                ]
            }
        }
    }
};
