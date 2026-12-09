export default {
    "format": 1,
    "id": "mautic",
    "name": "Mautic",
    "reference": {
        "domain": "mautic.org",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Mautic hostname",
                "placeholder": "mautic.example.com",
                "help": "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Mautic OAuth access token",
                "permissions": "Use a dedicated non-admin user with View access to the needed segments. API webhook registration also needs View Own, Create, Publish Own, and Delete Own for webhooks created by this user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Enable the API in Mautic and use the OAuth authorization code flow while signed in as the dedicated user. Paste the access token from the exchange. Replace it when it expires."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Mautic webhook signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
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
                    "request": "GET /api/users/self",
                    "account": "{id}",
                    "response_fields": [
                        "username"
                    ]
                },
                "actions": [
                    {
                        "name": "get_segment",
                        "request": "GET /api/segments/{segment_id}",
                        "summary": "Read the details of one contact segment by ID.",
                        "input": {
                            "segment_id": {
                                "type": "integer",
                                "description": "The Mautic segment ID.",
                                "required": true
                            }
                        }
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
                    "Open Webhooks in Mautic and choose New.",
                    "Enter a name, set the Webhook POST URL to {events_url}, and select the events to deliver.",
                    "Copy the webhook signing secret and save this configuration."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "Webhook-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "types": [
                    {
                        "type": "mautic.lead_post_save_new",
                        "summary": "A contact was identified."
                    },
                    {
                        "type": "mautic.lead_post_save_update",
                        "summary": "A contact was updated."
                    }
                ],
                "subscribe": {
                    "credential": "access_token",
                    "request": "POST /api/hooks/new",
                    "inputs": [
                        {
                            "id": "name",
                            "label": "Webhook name"
                        }
                    ],
                    "body": {
                        "name": "{name}",
                        "webhookUrl": "{events_url}",
                        "triggers": "{types}",
                        "secret": "{secret}",
                        "isPublished": true
                    },
                    "secret": {
                        "generate": true
                    },
                    "expect": {
                        "hook.isPublished": true
                    },
                    "id": "{hook.id}",
                    "unsubscribe": "DELETE /api/hooks/{subscription_id}/delete",
                    "response_example": {
                        "source": "https://devdocs.mautic.org/en/7.3/rest_api/webhooks.html",
                        "request_url": "https://example.com/hooks/mautic",
                        "request_events": [
                            "mautic.lead_post_save_new"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://mautic.example.com/api/hooks/new",
                            "settings": {
                                "host": "mautic.example.com"
                            },
                            "inputs": {
                                "name": "Contact updates"
                            },
                            "secret": "fixture-signing-secret",
                            "body": {
                                "name": "Contact updates",
                                "webhookUrl": "https://example.com/hooks/mautic",
                                "triggers": [
                                    "mautic.lead_post_save_new"
                                ],
                                "secret": "fixture-signing-secret",
                                "isPublished": true
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://mautic.example.com/api/hooks/2/delete"
                        },
                        "body": {
                            "hook": {
                                "id": 2,
                                "isPublished": true
                            }
                        }
                    }
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://devdocs.mautic.org/en/7.3/rest_api/authentication.html#authorization-header",
                    "https://docs.mautic.org/en/7.3/users_roles/managing_roles.html",
                    "https://docs.mautic.org/en/7.2/configuration/settings.html#api-settings"
                ],
                "quote": "Authorization: Bearer ACCESS_TOKEN"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://devdocs.mautic.org/en/7.3/rest_api/getting_started.html",
                    "https://devdocs.mautic.org/en/7.3/rest_api/users.html#get-current-user",
                    "https://devdocs.mautic.org/en/7.3/rest_api/segments.html#get-segment",
                    "https://devdocs.mautic.org/en/7.3/rest_api/api_v2.html"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://devdocs.mautic.org/en/7.3/webhooks/getting_started.html#securing-a-webhook",
                    "https://devdocs.mautic.org/en/7.3/webhooks/example_scripts.html",
                    "https://devdocs.mautic.org/en/7.3/rest_api/webhooks.html",
                    "https://raw.githubusercontent.com/mautic/mautic/7.2/app/bundles/WebhookBundle/Security/Permissions/WebhookPermissions.php",
                    "https://raw.githubusercontent.com/mautic/mautic/7.2/app/bundles/ApiBundle/Controller/CommonApiController.php"
                ],
                "quote": "a base64 encoded HMAC-SHA256 signature based on the request’s raw body"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://mautic.org/features/integrations-and-api/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "sign-in",
                "needs": "credentials.mautic_token_refresh",
                "detail": "Mautic defaults to a 60-minute access token lifetime. This manually supplied OAuth token requires replacement when it expires."
            },
            {
                "surface": "api",
                "needs": "api.vendor_openapi",
                "detail": "Mautic documents a separate API v2 at each signed-in installation. A public vendor OpenAPI document for the /api routes in this entry remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.vendor_signed_fixture",
                "detail": "The documented signature recipe still needs a Mautic-generated delivery with a known signing secret for qualification."
            },
            {
                "surface": "events",
                "needs": "events.keyed_batches",
                "detail": "A delivery can contain multiple arrays keyed by event type. Canonical event metadata needs support for unpacking that signed envelope."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "Mautic documents its API and webhooks. A first-party MCP server remains unverified."
            }
        ]
    }
};
