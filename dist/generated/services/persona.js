export default {
    "format": 1,
    "id": "persona",
    "name": "Persona",
    "reference": {
        "domain": "withpersona.com",
        "categories": [
            "identity-verification"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://docs.withpersona.com/_mcp/server",
                "registration": "client_id_document",
                "accepts": []
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml",
                "document_base_url": "https://api.withpersona.com/api/v1",
                "document_operations": [
                    "retrieve_an_account_type"
                ],
                "base_url": "https://api.withpersona.com",
                "headers": {
                    "Persona-Version": "2026-09-29",
                    "Key-Inflection": "kebab"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v1/api-keys"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "setup": [
                    "In the Persona Dashboard, open Integration, Webhooks (withpersona.com/dashboard/webhooks), and create a webhook.",
                    "Enter this as the URL: {events_url}, choose the events to send, and enable the webhook.",
                    "Copy the webhook's secret into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Persona-Signature",
                    "header_format": "t={timestamp},v1={signature}",
                    "header_sets": " ",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "unit": "s",
                        "tolerance_seconds": "host"
                    }
                },
                "event_type": "{body.data.attributes.name}",
                "event_id": "{body.data.id}",
                "types": [
                    {
                        "type": "account.created",
                        "summary": "An account is created."
                    },
                    {
                        "type": "verification.created",
                        "summary": "A verification is created."
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "api_headers": [
                        "Persona-Version",
                        "Key-Inflection"
                    ],
                    "request": "POST /api/v1/webhooks",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "name",
                            "label": "Webhook name"
                        }
                    ],
                    "body": {
                        "data": {
                            "attributes": {
                                "name": "{name}",
                                "url": "{events_url}",
                                "enabled-events": "{types}"
                            }
                        }
                    },
                    "id": "{data.id}",
                    "response_callback_url": "data.attributes.url",
                    "response_events": "data.attributes.enabled-events",
                    "secret": {
                        "from_response": "{data.attributes.secrets.0.value}"
                    },
                    "activate": {
                        "request": "POST /api/v1/webhooks/{subscription_id}/enable",
                        "create_expect": {
                            "data.attributes.status": "disabled"
                        },
                        "response_id": "data.id",
                        "response_callback_url": "data.attributes.url",
                        "expect": {
                            "data.attributes.status": "enabled"
                        }
                    },
                    "unsubscribe": "POST /api/v1/webhooks/{subscription_id}/archive",
                    "unsubscribe_response_id": "data.id",
                    "unsubscribe_expect": {
                        "data.attributes.status": "archived"
                    },
                    "response_example": {
                        "source": "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "account.created",
                            "verification.created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.withpersona.com/api/v1/webhooks",
                            "headers": {
                                "Persona-Version": "2026-09-29",
                                "Key-Inflection": "kebab"
                            },
                            "inputs": {
                                "name": "Account and verification events"
                            },
                            "body": {
                                "data": {
                                    "attributes": {
                                        "name": "Account and verification events",
                                        "url": "https://example.com/webhooks",
                                        "enabled-events": [
                                            "account.created",
                                            "verification.created"
                                        ]
                                    }
                                }
                            }
                        },
                        "body": {
                            "data": {
                                "id": "wbh_fixture",
                                "type": "webhook",
                                "attributes": {
                                    "status": "disabled",
                                    "url": "https://example.com/webhooks",
                                    "enabled-events": [
                                        "account.created",
                                        "verification.created"
                                    ],
                                    "secrets": [
                                        {
                                            "value": "fixture-signing-key",
                                            "expires-at": null
                                        }
                                    ]
                                }
                            }
                        },
                        "activation": {
                            "source": "https://docs.withpersona.com/api-reference/webhooks/enable-a-webhook",
                            "request": {
                                "method": "POST",
                                "url": "https://api.withpersona.com/api/v1/webhooks/wbh_fixture/enable",
                                "headers": {
                                    "Persona-Version": "2026-09-29",
                                    "Key-Inflection": "kebab"
                                }
                            },
                            "body": {
                                "data": {
                                    "id": "wbh_fixture",
                                    "type": "webhook",
                                    "attributes": {
                                        "status": "enabled",
                                        "url": "https://example.com/webhooks"
                                    }
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "POST",
                            "url": "https://api.withpersona.com/api/v1/webhooks/wbh_fixture/archive",
                            "headers": {
                                "Persona-Version": "2026-09-29",
                                "Key-Inflection": "kebab"
                            }
                        },
                        "cleanup_response": {
                            "source": "https://docs.withpersona.com/api-reference/webhooks/archive-a-webhook",
                            "status": 200,
                            "body": {
                                "data": {
                                    "id": "wbh_fixture",
                                    "type": "webhook",
                                    "attributes": {
                                        "status": "archived"
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Persona API key",
                "permissions": "The permissions the key was given when it was created; the API reference lists a 403 response for a request the key may not make. Creating a webhook, reading verifications and other resources are all subject to them.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "In the Persona Dashboard, create an API key and copy it. Persona's authentication page says the key is sent as an HTTP Bearer token."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves a webhook request came from Persona. Grants no access to the account.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "Found in the Webhooks section of the Persona Dashboard, on the webhook you created."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://withpersona.com/",
                    "https://docs.withpersona.com/getting-started.md",
                    "https://docs.withpersona.com/api-introduction",
                    "https://withpersona.com/legal/terms-of-use"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.withpersona.com/authentication"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.withpersona.com/_mcp/server"
                ]
            },
            "api": {
                "read": "2026-12-09",
                "from": [
                    "https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml",
                    "https://docs.withpersona.com/api-reference/api-keys/list-all-api-keys",
                    "https://docs.withpersona.com/2026-09-29/api-reference/account-types/retrieve-an-account-type"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.withpersona.com/webhooks",
                    "https://docs.withpersona.com/webhooks-best-practices",
                    "https://docs.withpersona.com/events",
                    "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook",
                    "https://docs.withpersona.com/api-reference/webhooks/create-a-webhook.md",
                    "https://docs.withpersona.com/api-reference/webhooks/enable-a-webhook.md",
                    "https://docs.withpersona.com/api-reference/webhooks/archive-a-webhook.md"
                ]
            }
        }
    }
};
