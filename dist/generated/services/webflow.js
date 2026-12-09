export default {
    "format": 1,
    "id": "webflow",
    "name": "Webflow",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "webflow.com",
        "categories": [
            "website-builder"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.webflow.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "app"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/webflow/openapi-spec/main/openapi/v2.yml",
                "document_operations": [
                    "list_sites"
                ],
                "base_url": "https://api.webflow.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/sites"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "An app token allowed to write sites, to create the webhook.",
                "subscribe": {
                    "credential": "app",
                    "request": "POST /v2/sites/{site_id}/webhooks",
                    "types_as": "single",
                    "require_events": true,
                    "event_types": [
                        "form_submission"
                    ],
                    "account_input": "site_id",
                    "response_account": "siteId",
                    "inputs": [
                        {
                            "id": "site_id",
                            "label": "Site ID",
                            "pattern": "^[0-9a-fA-F]{24}$",
                            "help": "The ID of the Webflow site the webhooks are made for."
                        }
                    ],
                    "body": {
                        "triggerType": "{types}",
                        "url": "{events_url}"
                    },
                    "id": "{id}",
                    "response_callback_url": "url",
                    "response_events": "triggerType",
                    "response_events_format": "single",
                    "secret": {
                        "held": true
                    },
                    "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
                    "response_example": {
                        "source": "https://developers.webflow.com/data/reference/webhooks/create",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "form_submission"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.webflow.com/v2/sites/580e63e98c9a982ac9b8b741/webhooks",
                            "inputs": {
                                "site_id": "580e63e98c9a982ac9b8b741"
                            },
                            "body": {
                                "triggerType": "form_submission",
                                "url": "https://example.com/webhooks"
                            }
                        },
                        "body": {
                            "id": "582266e0cd48de0f0e3c6d8b",
                            "siteId": "580e63e98c9a982ac9b8b741",
                            "triggerType": "form_submission",
                            "url": "https://example.com/webhooks"
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.webflow.com/v2/webhooks/582266e0cd48de0f0e3c6d8b"
                        },
                        "cleanup_response": {
                            "source": "https://developers.webflow.com/data/reference/webhooks/delete",
                            "status": 204
                        }
                    }
                },
                "setup": [
                    "Create the webhook with POST https://api.webflow.com/v2/sites/SITE_ID/webhooks, with a body holding triggerType and url.",
                    "url: {events_url}",
                    "Do not create it in the Webflow dashboard; those webhooks do not carry the signature headers.",
                    "Enter the signing secret that applies (the app's client secret, or the webhook's own secret) and save."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "x-webflow-signature",
                    "header_format": "{signature}",
                    "signed_content": "{timestamp}:{body}",
                    "timestamp": {
                        "value": "{header.x-webflow-timestamp}",
                        "unit": "ms",
                        "tolerance_seconds": 300
                    }
                },
                "event_type": "{body.triggerType}",
                "event_account": "{body.payload.siteId}",
                "event_id": "{body.payload.id}",
                "delivery_types": [
                    "form_submission"
                ],
                "examples": [
                    {
                        "name": "API form submission with the documented millisecond signature",
                        "source": "https://developers.webflow.com/data/docs/working-with-webhooks",
                        "at": "2026-12-08T03:00:00Z",
                        "secret": "fixture-webflow-signing-secret",
                        "headers": {
                            "x-webflow-timestamp": "1796698800000",
                            "x-webflow-signature": "4581b90a1baaffe6899c91ac16879d74ca11bc1084f93cd03122abfd241f57e7"
                        },
                        "body": "{\"triggerType\":\"form_submission\",\"payload\":{\"name\":\"Support Form\",\"siteId\":\"fixture-site\",\"data\":{\"Contact\":\"example@example.com\"},\"submittedAt\":\"2026-12-08T03:00:00Z\",\"id\":\"fixture-submission\",\"formId\":\"fixture-form\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "form_submission",
                            "id": "fixture-submission",
                            "account": "fixture-site"
                        }
                    }
                ],
                "types": [
                    {
                        "type": "form_submission",
                        "summary": "Details about a form submission."
                    },
                    {
                        "type": "site_publish",
                        "summary": "Details about a site publish event. Information about a site that was published."
                    },
                    {
                        "type": "page_created",
                        "summary": "Details about a new page event."
                    },
                    {
                        "type": "page_metadata_updated",
                        "summary": "Metadata of page is updated and published."
                    },
                    {
                        "type": "page_deleted",
                        "summary": "The information about a deleted page."
                    },
                    {
                        "type": "ecomm_new_order",
                        "summary": "The information about the new order."
                    },
                    {
                        "type": "ecomm_order_changed",
                        "summary": "The information about the order that changed."
                    },
                    {
                        "type": "ecomm_inventory_changed",
                        "summary": "The information about the inventory item that changed."
                    },
                    {
                        "type": "collection_item_created",
                        "summary": "The information about the collection item that was created."
                    },
                    {
                        "type": "collection_item_changed",
                        "summary": "The information about the collection item that was changed."
                    },
                    {
                        "type": "collection_item_deleted",
                        "summary": "The results from deleting the collection item."
                    },
                    {
                        "type": "collection_item_published",
                        "summary": "Allowed trigger type with its own documentation page; the event overview gives no description."
                    },
                    {
                        "type": "collection_item_unpublished",
                        "summary": "The results from unpublishing the collection item."
                    },
                    {
                        "type": "comment_created",
                        "summary": "Details about a new comment or a reply to an existing thread."
                    },
                    {
                        "type": "branch_created",
                        "summary": "Allowed trigger type in the create webhook reference; Webflow's pages give no description."
                    },
                    {
                        "type": "branch_merged",
                        "summary": "Allowed trigger type in the create webhook reference; Webflow's pages give no description."
                    },
                    {
                        "type": "branch_deleted",
                        "summary": "Allowed trigger type in the create webhook reference; Webflow's pages give no description."
                    }
                ]
            }
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Site token or workspace token",
                "permissions": "Chosen when the token is generated: each token carries only the scopes picked for it, such as reading or writing sites, pages and CMS content. A site token reaches one site.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Generate a site token in the site's settings, under Apps and integrations, or a workspace token."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Webflow app",
                "permissions": "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.",
                "authorization_url": "https://webflow.com/oauth/authorize",
                "token_url": "https://api.webflow.com/oauth/access_token",
                "scopes": [
                    "sites:read"
                ],
                "client": {
                    "setup": [
                        "Register a Data Client App in your Webflow workspace.",
                        "Set its redirect URI to: {redirect_url}",
                        "Choose the scopes the agent should have.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Verifies deliveries. A per-webhook signing key grants no API access. An OAuth client secret also authenticates the app in its OAuth flow.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "For a webhook created through an OAuth app, the app's client secret. For one created with a site token after April 14, 2025, the secret that webhook was given."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://webflow.com/",
                    "https://developers.webflow.com/",
                    "https://webflow.com/legal/trademark-usage-policy",
                    "https://status.webflow.com/",
                    "https://webflow.com/pricing"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.webflow.com/mcp/installing/claude-code.md",
                    "https://developers.webflow.com/mcp/reference/overview.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/webflow/openapi-spec/main/openapi/v2.yml",
                    "https://developers.webflow.com/data/v2.0.0/reference/authentication/site-token.md",
                    "https://developers.webflow.com/data/v2.0.0/reference/sites/list.md"
                ]
            },
            "app": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.webflow.com/data/v2.0.0/reference/oauth-app.md"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "quote": "timestamp + \":\" + JSON.stringify(request_body)",
                "from": [
                    "https://developers.webflow.com/data/docs/working-with-webhooks",
                    "https://developers.webflow.com/data/v2.0.0/reference/webhooks/create.md",
                    "https://developers.webflow.com/data/v2.0.0/reference/webhooks/delete.md",
                    "https://developers.webflow.com/data/reference/all-events",
                    "https://developers.webflow.com/data/reference/webhooks/events/form-submission"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.webflow_scoped_delivery",
                "detail": "Verify live site-token and OAuth app registration, including retry timestamps and the sender's JSON byte formatting. The documented fixture covers compact JSON. Form submissions have documented site and submission IDs. Other event types still need a verified per-delivery identity before they are offered for setup."
            }
        ]
    }
};
