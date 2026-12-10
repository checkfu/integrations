export default {
    "format": 1,
    "id": "circleci",
    "name": "CircleCI",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "circleci.com",
        "categories": [
            "ci-cd"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.circleci.com/v1/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://circleci.com/docs/api/v2/openapi.json",
                "document_operations": [
                    "getCurrentUser"
                ],
                "base_url": "https://circleci.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Circle-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/me"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Organization admin permissions in CircleCI, which are required to add, update or delete a webhook. A project can have up to 5 webhooks.",
                "setup": [
                    "In CircleCI open the project, then Project Settings, then Webhooks, and select Add Webhook.",
                    "Enter a name and this as the receiver URL: {events_url}",
                    "Choose certificate validation and select at least one event.",
                    "Type a secret token and copy the same value into the box below. CircleCI treats the token as optional, but without it nothing is signed."
                ],
                "subscribe": {
                    "credential": "api_token",
                    "request": "POST /api/v2/webhook",
                    "inputs": [
                        {
                            "id": "project_id",
                            "label": "Project ID"
                        },
                        {
                            "id": "name",
                            "label": "Webhook name"
                        }
                    ],
                    "body": {
                        "name": "{name}",
                        "events": "{types}",
                        "url": "{events_url}",
                        "verify-tls": true,
                        "signing-secret": "{secret}",
                        "scope": {
                            "id": "{project_id}",
                            "type": "project"
                        }
                    },
                    "secret": {
                        "generate": true
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /api/v2/webhook/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "events",
                    "response_example": {
                        "source": "https://circleci.com/docs/api/v2/#tag/Webhook/operation/createWebhook",
                        "request_url": "https://example.com/hooks/circleci",
                        "request_events": [
                            "workflow-completed"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://circleci.com/api/v2/webhook",
                            "inputs": {
                                "project_id": "39723015-b399-4601-9ff6-bd1bfbed8fa8",
                                "name": "my-webhook"
                            },
                            "secret": "fixture-signing-secret",
                            "body": {
                                "name": "my-webhook",
                                "events": [
                                    "workflow-completed"
                                ],
                                "url": "https://example.com/hooks/circleci",
                                "verify-tls": true,
                                "signing-secret": "fixture-signing-secret",
                                "scope": {
                                    "id": "39723015-b399-4601-9ff6-bd1bfbed8fa8",
                                    "type": "project"
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://circleci.com/api/v2/webhook/8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90"
                        },
                        "body": {
                            "id": "8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90",
                            "name": "my-webhook",
                            "url": "https://example.com/hooks/circleci",
                            "verify_tls": true,
                            "signing_secret": "********",
                            "events": [
                                "workflow-completed"
                            ],
                            "scope": {
                                "id": "39723015-b399-4601-9ff6-bd1bfbed8fa8",
                                "type": "project"
                            }
                        }
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "circleci-signature",
                    "header_format": "v1={signature}",
                    "header_separator": ",",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "CircleCI workflow event signed with the published Python example",
                        "source": "https://circleci.com/docs/guides/integration/outbound-webhooks/#verify-webhook-signatures",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "secret",
                        "headers": {
                            "circleci-signature": "v0=deprecated, v1=6b5efcd4dbb0a973bfe3f641354cc4a95a08b59aa8ec9741d7b68019ee0b72e0"
                        },
                        "body": "{\"id\":\"fixture-workflow-event\",\"type\":\"workflow-completed\",\"happened_at\":\"2026-12-07T00:00:00.000Z\"}",
                        "expected": {
                            "proof": "signature",
                            "event": "workflow-completed",
                            "id": "fixture-workflow-event",
                            "account": null
                        }
                    }
                ],
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "occurred_at": {
                    "value": "{body.happened_at}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "workflow-completed",
                        "summary": "A workflow has reached a terminal state."
                    },
                    {
                        "type": "job-completed",
                        "summary": "A job has reached a terminal state."
                    }
                ]
            }
        },
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Personal API token",
                "permissions": "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "help": "In the CircleCI application open User settings, then Personal API Tokens, and select Create New Token. Copy it at once, it cannot be shown again."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook secret token",
                "permissions": "Proves a delivery came from CircleCI. Grants no access to CircleCI.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret token",
                        "secret": true,
                        "help": "The secret token you typed when adding the webhook in the project's settings. It is optional there, but needed here to check signatures."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://circleci.com/docs/guides/toolkit/managing-api-tokens/",
                    "https://circleci.com/docs/guides/integration/outbound-webhooks/",
                    "https://circleci.com/changelog/hosted-mcp-server-now-available/",
                    "https://mcp.circleci.com/.well-known/oauth-protected-resource"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://circleci.com/changelog/hosted-mcp-server-now-available/",
                    "https://mcp.circleci.com/.well-known/oauth-protected-resource",
                    "https://circleci.com/docs/guides/toolkit/connecting-to-the-circleci-mcp-server/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://circleci.com/docs/api/v2/",
                    "https://circleci.com/docs/api/v2/openapi.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://circleci.com/docs/guides/integration/outbound-webhooks/",
                    "https://circleci.com/docs/reference/outbound-webhooks-reference/",
                    "https://circleci.com/docs/api/v2/openapi.json"
                ]
            }
        }
    }
};
