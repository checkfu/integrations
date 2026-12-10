export default {
    "format": 1,
    "id": "copper",
    "name": "Copper",
    "reference": {
        "domain": "copper.com",
        "categories": [
            "crm"
        ],
        "settings": [
            {
                "id": "user_email",
                "label": "Copper API key owner's email",
                "placeholder": "owner@example.com",
                "pattern": "^[^@\\s]+@[^@\\s]+$",
                "help": "Use the email address of the Copper administrator who generated the API key."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Copper Developer API key",
                "permissions": "Copper administrators generate API keys. These keys can read and change Copper data. The check reads the associated account and the named action reads the key owner's user record.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In Copper, open Settings > Integrations > API Keys and select Generate API Key. Use the email of the administrator who owns that key."
                    }
                ]
            },
            "webhook_token": {
                "type": "secret",
                "label": "Copper webhook receiver token",
                "fields": [
                    {
                        "id": "token",
                        "label": "Receiver token",
                        "secret": true,
                        "help": "Set a dedicated random value for the top-level secret field in Copper webhook notifications."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.copper.com/developer_api/v1",
                "headers": {
                    "Content-Type": "application/json",
                    "X-PW-Application": "developer_api",
                    "X-PW-UserEmail": "{user_email}"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-PW-AccessToken",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /account",
                    "account": "{id}",
                    "response_fields": [
                        "name",
                        "primary_timezone"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_api_user",
                        "request": "GET /users/me",
                        "summary": "Read the Copper user who owns the selected API key."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_token"
                    }
                ],
                "requires": "A Copper Developer API credential and an HTTPS receiver URL.",
                "setup": [
                    "Create a webhook subscription in Copper's Developer API with one entity type and one event.",
                    "Set target to the HTTPS receiver URL and put the dedicated receiver token in secret.secret as the only entry in the secret object."
                ],
                "verify": {
                    "type": "token",
                    "body_field": "secret"
                },
                "event_type": "{body.type}.{body.event}",
                "types": [
                    {
                        "type": "lead.update",
                        "summary": "A lead was updated."
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "api_headers": [
                        "Content-Type",
                        "X-PW-Application",
                        "X-PW-UserEmail"
                    ],
                    "request": "POST /webhooks",
                    "body": {
                        "target": "{events_url}",
                        "type": "lead",
                        "event": "update",
                        "secret": {
                            "secret": "{secret}"
                        },
                        "custom_field_computed_values": false
                    },
                    "secret": {
                        "generate": true
                    },
                    "expect": {
                        "type": "lead",
                        "event": "update"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /webhooks/{subscription_id}",
                    "response_callback_url": "target",
                    "response_example": {
                        "source": "https://developer.copper.com/webhooks/create-new-subscription.html",
                        "request_url": "https://checks.example.com/received",
                        "request_events": [
                            "lead.update"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.copper.com/developer_api/v1/webhooks",
                            "settings": {
                                "user_email": "owner@example.com"
                            },
                            "secret": "receiver-fixture-token",
                            "headers": {
                                "Content-Type": "application/json",
                                "X-PW-Application": "developer_api",
                                "X-PW-UserEmail": "owner@example.com"
                            },
                            "body": {
                                "target": "https://checks.example.com/received",
                                "type": "lead",
                                "event": "update",
                                "secret": {
                                    "secret": "receiver-fixture-token"
                                },
                                "custom_field_computed_values": false
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.copper.com/developer_api/v1/webhooks/17065",
                            "headers": {
                                "Content-Type": "application/json",
                                "X-PW-Application": "developer_api",
                                "X-PW-UserEmail": "owner@example.com"
                            }
                        },
                        "body": {
                            "id": 17065,
                            "target": "https://checks.example.com/received",
                            "type": "lead",
                            "event": "update",
                            "secret": {
                                "secret": "hook_source",
                                "key": "copper_notifications"
                            },
                            "headers": {
                                "Authentication": "Bearer token"
                            },
                            "custom_field_computed_values": false,
                            "created_at": 1489173015
                        }
                    }
                }
            }
        },
        "sources": {
            "api_auth": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.copper.com/introduction/authentication.html",
                    "https://developer.copper.com/introduction/requests.html"
                ],
                "quote": "You have to include the token in the header of every request, along with the email address of the user who generated the token."
            },
            "key_setup": {
                "read": "2026-12-07",
                "from": [
                    "https://support.copper.com/en/articles/8823347-generating-an-api-key"
                ],
                "quote": "Only Admin users are able to generate API Keys."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.copper.com/account-and-users/fetch-account-details.html",
                    "https://developer.copper.com/account-and-users/fetch-api-user.html",
                    "https://developer.copper.com/account-and-users/fetch-user-by-id.html"
                ]
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.copper.com/introduction/oauth/index.html",
                    "https://developer.copper.com/introduction/oauth/quickstart.html"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.copper.com/v1/openapi.json",
                    "https://support.copper.com/en/articles/13004601-how-to-create-a-custom-copper-gpt"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.copper.com/mcp",
                    "https://support.copper.com/en/articles/18549126-copper-mcp-use-cases-and-faqs"
                ],
                "quote": "Copper MCP is in private beta. You must be invited to be able to access it."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.copper.com/webhooks/overview.html",
                    "https://developer.copper.com/webhooks/create-new-subscription.html",
                    "https://developer.copper.com/webhooks/update-a-subscription.html",
                    "https://developer.copper.com/webhooks/delete-subscription-unsubscribe.html",
                    "https://developer.copper.com/webhooks/notification-example.html"
                ],
                "quote": "Custom key/value pairs that are sent with every notification."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.copper_partner_oauth",
                "detail": "Copper documents a separately registered partner client, an authorization code sent to a POST callback, and the developer/v1/all scope. This scope allows modifying account data. Partner registration and the OAuth exchange remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.copper_bounded_spec_projection",
                "detail": "Copper's OpenAPI file for GPT Actions imports write operations and uses a variable user ID path. The named read fixes the route to /users/me and the request headers to the configured key owner."
            },
            {
                "surface": "mcp",
                "needs": "mcp.copper_beta_access",
                "detail": "Copper documents a read-only Claude connector in an invite-only beta. The connection guide requires authentication and the public documentation gives no general client endpoint or OAuth discovery metadata."
            },
            {
                "surface": "events",
                "needs": "events.copper_shared_token_fixture",
                "detail": "Copper's delivery example carries a configured shared token as a top-level JSON field. This can authenticate the sender while leaving event metadata as claims. Native catalog evidence currently requires a delivery signature and cannot record this shared-token fixture."
            },
            {
                "surface": "events",
                "needs": "events.copper_subscription_pairs",
                "detail": "The catalog prepares creation and removal for the documented lead.update subscription. Copper accepts one entity and one event per subscription. Other pairs and updates remain outside the catalog setup."
            }
        ]
    }
};
