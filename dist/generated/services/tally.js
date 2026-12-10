export default {
    "format": 1,
    "id": "tally",
    "name": "Tally",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "tally.so",
        "categories": [
            "forms"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://api.tally.so/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developers.tally.so/api-reference/openapi.json",
                "document_operations": [
                    "get_users_me"
                ],
                "base_url": "https://api.tally.so",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/me",
                    "account": "{fullName}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "Publish the form, open its Integrations tab, and choose Connect for Webhooks.",
                    "Endpoint URL: {events_url}",
                    "Turn on the signing secret option and enter the signing secret, then save."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "Tally-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Tally form response signed with the published Node example",
                        "source": "https://tally.so/help/webhooks",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "fixture-tally-secret",
                        "headers": {
                            "Tally-Signature": "h5B7ifR3bsk2tiaq1N1AHpX/9Y2qQ4FzXtqc0f39CBw="
                        },
                        "body": "{\"eventId\":\"a4cb511e-d513-4fa5-baee-b815d718dfd1\",\"eventType\":\"FORM_RESPONSE\",\"createdAt\":\"2026-12-07T00:00:00.000Z\",\"data\":{\"responseId\":\"fixture-response\",\"formId\":\"fixture-form\",\"fields\":[]}}",
                        "expected": {
                            "proof": "signature",
                            "event": "FORM_RESPONSE",
                            "id": "a4cb511e-d513-4fa5-baee-b815d718dfd1",
                            "account": null
                        }
                    }
                ],
                "event_type": "{body.eventType}",
                "event_id": "{body.eventId}",
                "occurred_at": {
                    "value": "{body.createdAt}",
                    "unit": "iso"
                },
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /webhooks",
                    "inputs": [
                        {
                            "id": "form_id",
                            "label": "Form ID",
                            "help": "The ID of the form to send responses from."
                        }
                    ],
                    "body": {
                        "formId": "{form_id}",
                        "url": "{events_url}",
                        "eventTypes": "{types}",
                        "signingSecret": "{secret}"
                    },
                    "secret": {
                        "generate": true
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /webhooks/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "eventTypes",
                    "response_example": {
                        "source": "https://developers.tally.so/api-reference/endpoint/webhooks/post.md",
                        "request_url": "https://example.com/hooks/tally",
                        "request_events": [
                            "FORM_RESPONSE"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.tally.so/webhooks",
                            "inputs": {
                                "form_id": "abc123"
                            },
                            "secret": "fixture-signing-secret",
                            "body": {
                                "formId": "abc123",
                                "url": "https://example.com/hooks/tally",
                                "eventTypes": [
                                    "FORM_RESPONSE"
                                ],
                                "signingSecret": "fixture-signing-secret"
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.tally.so/webhooks/fixture-hook"
                        },
                        "body": {
                            "id": "fixture-hook",
                            "url": "https://example.com/hooks/tally",
                            "eventTypes": [
                                "FORM_RESPONSE"
                            ],
                            "isEnabled": true,
                            "createdAt": "2026-12-07T00:00:00.000Z"
                        }
                    }
                },
                "types": [
                    {
                        "type": "FORM_RESPONSE",
                        "summary": "A new form submission."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Tally",
                "permissions": "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://api.tally.so/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "tly-...",
                        "help": "Create one in Tally under Settings, then API keys (tally.so/settings/api-keys). It is shown once."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Tally. Grants no access to Tally.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Any long random text. Enter the same value as the signing secret of the webhook in Tally."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://tally.so/help/press-kit",
                    "https://tally.so/llms.txt",
                    "https://developers.tally.so/api-reference/introduction.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.tally.so/api-reference/mcp.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.tally.so/api-reference/introduction.md",
                    "https://developers.tally.so/api-reference/api-keys.md",
                    "https://developers.tally.so/api-reference/endpoint/users/me/get.md",
                    "https://developers.tally.so/api-reference/openapi.json"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.tally.so/api-reference/api-keys.md",
                    "https://tally.so/help/webhooks"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://tally.so/help/webhooks",
                    "https://developers.tally.so/api-reference/endpoint/webhooks/post.md",
                    "https://developers.tally.so/api-reference/endpoint/webhooks/delete.md"
                ]
            }
        }
    }
};
