export default {
    "format": 1,
    "id": "kit",
    "name": "Kit",
    "reference": {
        "domain": "kit.com",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Kit V4 API key",
                "permissions": "Grants access to your own Kit account for personal automation or testing. Kit requires app OAuth for public integrations.",
                "fields": [
                    {
                        "id": "key",
                        "label": "V4 API key",
                        "secret": true,
                        "help": "Open Developer Settings in Kit, add a key under V4 Keys, and copy it when shown."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Kit",
                "permissions": "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans.",
                "discover": "https://app.kit.com/mcp",
                "registration": "dynamic"
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Kit webhook endpoint signing secret",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Endpoint signing secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.kit.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Kit-Api-Key",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v4/account",
                    "account": "{account.id}"
                },
                "actions": [
                    {
                        "name": "list_tags",
                        "request": "GET /v4/tags?per_page=5",
                        "summary": "List up to five tags in the connected Kit account."
                    }
                ]
            },
            "mcp": {
                "url": "https://app.kit.com/mcp",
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
                    "header": "X-Kit-Signature",
                    "header_format": "t={timestamp},v1={signature}",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "batch": "body.events",
                "event_type": "{event.type}",
                "event_id": "{event.id}",
                "occurred_at": {
                    "value": "{event.created}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "subscriber.created",
                        "summary": "A subscriber was added to the account."
                    },
                    {
                        "type": "subscriber.activated",
                        "summary": "A subscriber became active."
                    },
                    {
                        "type": "tag.created",
                        "summary": "A tag was created in the account."
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /v4/webhook_endpoints",
                    "body": {
                        "url": "{events_url}",
                        "events": "{types}"
                    },
                    "secret": {
                        "from_response": "{webhook_endpoint.secret}"
                    },
                    "id": "{webhook_endpoint.id}",
                    "unsubscribe": "DELETE /v4/webhook_endpoints/{subscription_id}",
                    "response_callback_url": "webhook_endpoint.url",
                    "response_events": "webhook_endpoint.events",
                    "expect": {
                        "webhook_endpoint.status": "active"
                    },
                    "response_example": {
                        "source": "https://developers.kit.com/api-reference/webhooks/create-a-webhook-endpoint",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "subscriber.created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.kit.com/v4/webhook_endpoints",
                            "body": {
                                "url": "https://example.com/webhooks",
                                "events": [
                                    "subscriber.created"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.kit.com/v4/webhook_endpoints/5"
                        },
                        "body": {
                            "webhook_endpoint": {
                                "id": 5,
                                "url": "https://example.com/webhooks",
                                "events": [
                                    "subscriber.created"
                                ],
                                "status": "active",
                                "secret": "whsec_ZXhhbXBsZS1zaWduaW5nLWtleQ=="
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
                    "https://developers.kit.com/api-reference/authentication",
                    "https://help.kit.com/en/articles/9902901-kit-api-overview"
                ],
                "quote": "Send an API key only in the X-Kit-Api-Key header."
            },
            "rest_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.kit.com/api-reference/oauth-refresh-token-flow"
                ],
                "quote": "https://api.kit.com/v4/oauth/token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.kit.com/api-reference/accounts/get-current-account",
                    "https://developers.kit.com/api-reference/tags/list-tags",
                    "https://developers.kit.com/api-reference/v4.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.kit.com/mcp/kit-mcp",
                    "https://help.kit.com/en/articles/14827557-how-to-connect-the-ai-connectors-to-your-ai-tools",
                    "https://app.kit.com/.well-known/oauth-protected-resource/mcp",
                    "https://api.kit.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://app.kit.com/oauth/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.kit.com/webhooks/overview",
                    "https://developers.kit.com/webhooks/delivery-format",
                    "https://developers.kit.com/webhooks/event-types",
                    "https://developers.kit.com/webhooks/verifying-signatures"
                ],
                "quote": "Kit sends an X-Kit-Signature header with a timestamp and one or more signatures"
            },
            "webhook_signature": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.kit.com/webhooks/verifying-signatures"
                ],
                "quote": "HMAC-SHA256 of the string \"{t}.{raw_body}\""
            },
            "webhook_lifecycle": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.kit.com/webhooks/getting-started",
                    "https://developers.kit.com/api-reference/webhooks/create-a-webhook-endpoint",
                    "https://developers.kit.com/api-reference/webhooks/delete-a-webhook-endpoint",
                    "https://developers.kit.com/api-reference/webhooks/rotate-a-webhook-endpoint-secret"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.openapi_operation_selection",
                "detail": "Kit publishes V4 OpenAPI 3.0.3. The host importer accepts an explicit account and tags selection, but the complete document exceeds its compiled size limit. The catalog provides the bounded REST requests directly."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.json_token_exchange",
                "detail": "Kit App Store integrations need app OAuth with a JSON token exchange. The API setup here uses a personal V4 key, and Kit MCP uses separate public OAuth discovery."
            },
            {
                "surface": "events",
                "needs": "events.vendor_signed_fixture",
                "detail": "The signing guide publishes a shortened signature and code examples. Delivery verification and automatic registration await raw delivery bytes with a complete Kit signature and known key. The old /v4/webhooks routes belong to the previous-generation webhook API."
            },
            {
                "surface": "events",
                "needs": "events.batched_delivery",
                "detail": "The endpoint sends an events array with stable per-event IDs and reuses a separate delivery ID on retry. Handling batches and overlapping signing keys during rotation remains to be qualified."
            }
        ]
    }
};
