export default {
    "format": 1,
    "id": "mailerlite",
    "name": "MailerLite",
    "reference": {
        "domain": "mailerlite.com",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "MailerLite API token",
                "permissions": "Grants API access to the MailerLite account. The key is tied to its creator and stops working when that user is removed or deleted.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "In the current MailerLite dashboard, open Integrations, MailerLite API, and choose Generate new token. Copy it when it is shown."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to MailerLite",
                "permissions": "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access.",
                "discover": "https://mcp.mailerlite.com/mcp",
                "registration": "dynamic"
            },
            "webhook_secret": {
                "type": "secret",
                "label": "MailerLite webhook signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://connect.mailerlite.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json"
                },
                "check": {
                    "request": "GET /api/groups?limit=1&page=1",
                    "expect": {
                        "meta.current_page": 1
                    },
                    "response_fields": [
                        "data",
                        "meta.per_page"
                    ]
                },
                "actions": [
                    {
                        "name": "list_groups",
                        "request": "GET /api/groups?limit=5&page=1",
                        "summary": "List up to five subscriber groups in the MailerLite account."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.mailerlite.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.event}",
                "types": [
                    {
                        "type": "subscriber.created",
                        "summary": "A subscriber was added to the account."
                    },
                    {
                        "type": "subscriber.updated",
                        "summary": "A subscriber's custom fields or confirmation status changed."
                    },
                    {
                        "type": "subscriber.bounced",
                        "summary": "A subscriber address bounced."
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /api/webhooks",
                    "body": {
                        "url": "{events_url}",
                        "events": "{types}",
                        "enabled": true,
                        "batchable": false
                    },
                    "secret": {
                        "from_response": "{data.secret}"
                    },
                    "id": "{data.id}",
                    "unsubscribe": "DELETE /api/webhooks/{subscription_id}",
                    "response_callback_url": "data.url",
                    "response_events": "data.events",
                    "expect": {
                        "data.enabled": true
                    },
                    "response_example": {
                        "source": "https://developers.mailerlite.com/api/webhooks#create-a-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "subscriber.bounced"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://connect.mailerlite.com/api/webhooks",
                            "body": {
                                "url": "https://example.com/webhooks",
                                "events": [
                                    "subscriber.bounced"
                                ],
                                "enabled": true,
                                "batchable": false
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://connect.mailerlite.com/api/webhooks/68074372004316503"
                        },
                        "cleanup_response": {
                            "source": "https://developers.mailerlite.com/api/webhooks#delete-a-webhook",
                            "status": 204
                        },
                        "body": {
                            "data": {
                                "id": "68074372004316503",
                                "url": "https://example.com/webhooks",
                                "events": [
                                    "subscriber.bounced"
                                ],
                                "enabled": true,
                                "secret": "example-webhook-signing-secret"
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
                    "https://developers.mailerlite.com/getting-started#authentication",
                    "https://www.mailerlite.com/help/where-to-find-the-mailerlite-api-key-groupid-and-documentation"
                ],
                "quote": "Authorization: Bearer XXX"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.mailerlite.com/",
                    "https://developers.mailerlite.com/api/groups#list-all-groups",
                    "https://developers.mailerlite.com/llms.txt"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.mailerlite.com/mcp",
                    "https://www.mailerlite.com/help/how-to-connect-mailerlites-mcp",
                    "https://mcp.mailerlite.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.mailerlite.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://mcp.mailerlite.com/token"
            },
            "plan": {
                "read": "2026-12-07",
                "from": [
                    "https://www.mailerlite.com/pricing"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.mailerlite.com/api/webhooks#security",
                    "https://developers.mailerlite.com/api/webhooks#create-a-webhook",
                    "https://developers.mailerlite.com/api/webhooks#delete-a-webhook",
                    "https://developers.mailerlite.com/api/webhooks#payloads"
                ],
                "quote": "Webhook requests include Signature header"
            },
            "webhook_signing": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.mailerlite.com/api/webhooks#security"
                ],
                "quote": "return hash_hmac('sha256', $jsonPayload, $secret);"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vendor_openapi",
                "detail": "A current first-party machine-readable OpenAPI document for connect.mailerlite.com remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.free_plan_qualification",
                "detail": "MailerLite pricing lists limited API and MCP access on Free. Account-specific limits for the modeled operations remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.vendor_signed_fixture",
                "detail": "MailerLite publishes payload examples and the signing function. Delivery verification and automatic registration await a vendor delivery with the Signature header and a known signing key."
            },
            {
                "surface": "events",
                "needs": "events.batched_payloads",
                "detail": "The listed events use single payloads with an event field. Batched events use an events array and different metadata fields, and the published examples do not establish a verified delivery ID."
            }
        ]
    }
};
