export default {
    "format": 1,
    "id": "airtable",
    "name": "Airtable",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "airtable.com",
        "categories": [
            "databases"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.airtable.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://api.airtable.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /v0/meta/whoami",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_user_info",
                        "request": "GET /v0/meta/whoami",
                        "summary": "Get the id of the token's owner, and its scopes when signed in with OAuth."
                    },
                    {
                        "name": "list_bases",
                        "request": "GET /v0/meta/bases",
                        "summary": "List the bases the token can reach, with their names and permission levels."
                    },
                    {
                        "name": "list_webhook_payloads",
                        "request": "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads",
                        "summary": "List the changes recorded by a webhook, from a cursor. Also extends the webhook by 7 days."
                    }
                ]
            },
            "poll": [
                {
                    "id": "webhook_payloads",
                    "summary": "Read the ordered payloads for an existing Airtable webhook. Reading extends an active webhook.",
                    "credential": "token",
                    "request": "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads",
                    "inputs": [
                        {
                            "id": "baseId",
                            "label": "Base ID",
                            "pattern": "^app[A-Za-z0-9]{14}$"
                        },
                        {
                            "id": "webhookId",
                            "label": "Webhook ID",
                            "pattern": "^ach[A-Za-z0-9]{14}$"
                        }
                    ],
                    "query": {
                        "limit": 10
                    },
                    "page_size_parameter": "limit",
                    "items": "payloads",
                    "item_id": "baseTransactionNumber",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "timestamp"
                    },
                    "cursor": {
                        "kind": "sequence",
                        "parameter": "cursor",
                        "initial": 1,
                        "next_field": "cursor",
                        "more_field": "mightHaveMore"
                    },
                    "examples": [
                        {
                            "source": "https://airtable.com/developers/web/api/list-webhook-payloads",
                            "host": "api.airtable.com",
                            "request": {
                                "url": "https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000/payloads?limit=10&cursor=1"
                            },
                            "start": "2022-02-02T00:00:00Z",
                            "inputs": {
                                "baseId": "app00000000000000",
                                "webhookId": "ach00000000000000"
                            },
                            "body": {
                                "cursor": 5,
                                "mightHaveMore": false,
                                "payloads": [
                                    {
                                        "actionMetadata": {
                                            "source": "client",
                                            "sourceMetadata": {
                                                "user": {
                                                    "email": "foo@bar.com",
                                                    "id": "usr00000000000000",
                                                    "permissionLevel": "create"
                                                }
                                            }
                                        },
                                        "baseTransactionNumber": 4,
                                        "payloadFormat": "v0",
                                        "timestamp": "2022-02-01T21:25:05.663Z"
                                    }
                                ]
                            }
                        }
                    ]
                }
            ],
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_mac"
                    }
                ],
                "requires": "Creator level permissions on the base. Webhooks made with a personal access token or OAuth token expire after 7 days unless refreshed, and a base holds 10 webhooks at most (2 per OAuth integration).",
                "setup": [
                    "Create a webhook with the Create a webhook request for your base, and send this address as its notificationUrl.",
                    "Notification address: {events_url}",
                    "Copy the macSecretBase64 from the answer into the box below, because it cannot be retrieved later.",
                    "Airtable sends only a ping, so fetch the changes with List webhook payloads and keep the webhook alive by calling it or Refresh webhook within 7 days."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Airtable-Content-MAC",
                    "header_format": "hmac-sha256={signature}",
                    "signed_content": "{body}",
                    "secret": {
                        "decode": "base64"
                    }
                },
                "notification_poll": {
                    "poll": "webhook_payloads",
                    "subscription_input": "webhookId",
                    "subscription_field": "webhook.id",
                    "input_fields": {
                        "baseId": "base.id"
                    }
                },
                "types": [
                    {
                        "type": "changes",
                        "summary": "Read changes from the registered webhook's ordered payloads."
                    }
                ],
                "examples": [
                    {
                        "name": "Airtable documented notification signed with a fixture MAC secret",
                        "source": "https://airtable.com/developers/web/api/webhooks-overview#webhook-notification-delivery",
                        "at": "2022-02-01T21:25:05.663Z",
                        "secret": "Zml4dHVyZS13ZWJob29rLXNpZ25pbmcta2V5",
                        "headers": {
                            "X-Airtable-Content-MAC": "hmac-sha256=939d52501d9cb4ad1c5cc0616b7237b1e501b4c93be5513a3a5df5c46f4afc69"
                        },
                        "body": "{\"base\":{\"id\":\"app00000000000000\"},\"webhook\":{\"id\":\"ach00000000000000\"},\"timestamp\":\"2022-02-01T21:25:05.663Z\"}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "subscribe": {
                    "credential": "token",
                    "request": "POST /v0/bases/{baseId}/webhooks",
                    "inputs": [
                        {
                            "id": "baseId",
                            "label": "Base ID"
                        }
                    ],
                    "body": {
                        "notificationUrl": "{events_url}",
                        "specification": {
                            "options": {
                                "filters": {
                                    "dataTypes": [
                                        "tableData"
                                    ]
                                }
                            }
                        }
                    },
                    "secret": {
                        "from_response": "{macSecretBase64}"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /v0/bases/{baseId}/webhooks/{subscription_id}",
                    "response_example": {
                        "source": "https://airtable.com/developers/web/api/create-a-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "changes"
                        ],
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000"
                        },
                        "request": {
                            "method": "POST",
                            "url": "https://api.airtable.com/v0/bases/app00000000000000/webhooks",
                            "at": "2023-01-15T00:00:00.000Z",
                            "inputs": {
                                "baseId": "app00000000000000"
                            },
                            "body": {
                                "notificationUrl": "https://example.com/webhooks",
                                "specification": {
                                    "options": {
                                        "filters": {
                                            "dataTypes": [
                                                "tableData"
                                            ]
                                        }
                                    }
                                }
                            }
                        },
                        "renewal": {
                            "source": "https://airtable.com/developers/web/api/refresh-a-webhook",
                            "at": "2023-01-19T00:00:00.000Z",
                            "request": {
                                "method": "POST",
                                "url": "https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000/refresh"
                            },
                            "body": {
                                "expirationTime": "2023-01-26T00:00:00.000Z"
                            },
                            "expires_at": "2023-01-26T00:00:00.000Z"
                        },
                        "body": {
                            "id": "ach00000000000000",
                            "macSecretBase64": "someBase64MacSecret",
                            "expirationTime": "2023-01-20T00:00:00.000Z"
                        }
                    },
                    "lasts_seconds": 604800,
                    "expires_at": "{expirationTime}",
                    "renew": {
                        "request": "POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh"
                    }
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Airtable",
                "permissions": "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.",
                "discover": "https://mcp.airtable.com/mcp",
                "registration": "dynamic"
            },
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Only the scopes chosen when the token was created, on the bases and workspaces added to it. A personal access token works on the API.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Create one at airtable.com/create/tokens, choose its scopes and the bases it can reach, and copy it straight away, because Airtable shows it only once. To create webhooks through the API the token needs the webhook:manage scope, plus data.records:read for tableData or schema.bases:read for tableFields and tableMetadata."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Airtable OAuth integration",
                "permissions": "The scopes the owner's integration asks for, approved by the person signing in. Access lasts 60 minutes and is renewed with a refresh token that stays valid for 60 days of non-use. This sign-in works on the API only.",
                "authorization_url": "https://airtable.com/oauth2/v1/authorize",
                "token_url": "https://airtable.com/oauth2/v1/token",
                "scopes": [
                    "data.records:read",
                    "data.records:write",
                    "data.recordComments:read",
                    "data.recordComments:write",
                    "schema.bases:read",
                    "schema.bases:write",
                    "webhook:manage"
                ],
                "client_auth": "client_secret_basic",
                "refresh": {
                    "rotates": true,
                    "default_lifetime_seconds": 3600
                },
                "client": {
                    "setup": [
                        "Register an OAuth integration at airtable.com/create/oauth.",
                        "Add this redirect URL: {redirect_url}",
                        "Enable every scope this entry asks for, and create a client secret.",
                        "Copy the client ID and secret. To use the integration outside development, Airtable also requires a Terms of Service URL, a support email and a Privacy Policy URL."
                    ]
                }
            },
            "webhook_mac": {
                "type": "secret",
                "label": "Webhook MAC secret",
                "permissions": "Proves a notification came from Airtable. Grants no access to Airtable.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "MAC secret (base64)",
                        "secret": true,
                        "help": "Airtable returns it once, as macSecretBase64, when the webhook is created, and cannot return it again."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.airtable.com",
                    "https://airtable.com/developers/web/api/introduction.md",
                    "https://airtable.com/pricing",
                    "https://support.airtable.com",
                    "https://status.airtable.com"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://support.airtable.com/articles/9897799762-using-the-airtable-mcp-server",
                    "https://airtable.com/developers/agents/mcp/tools.md",
                    "https://airtable.com/developers/agents/mcp/getting-started"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://airtable.com/developers/web/api/introduction.md",
                    "https://airtable.com/developers/web/api/get-user-id-scopes",
                    "https://airtable.com/developers/web/api/list-bases",
                    "https://airtable.com/developers/web/api/list-webhook-payloads",
                    "https://airtable.com/developers/web/guides/personal-access-tokens"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://airtable.com/developers/web/guides/personal-access-tokens",
                    "https://airtable.com/developers/web/api/oauth-reference",
                    "https://airtable.com/developers/web/api/scopes"
                ]
            },
            "poll": {
                "read": "2026-12-08",
                "from": [
                    "https://airtable.com/developers/web/api/list-webhook-payloads",
                    "https://airtable.com/developers/web/api/model/webhooks-payload"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://airtable.com/developers/web/api/webhooks-overview.md",
                    "https://airtable.com/developers/web/api/create-a-webhook.md",
                    "https://airtable.com/developers/web/api/delete-a-webhook.md",
                    "https://airtable.com/developers/web/api/refresh-a-webhook.md"
                ]
            }
        }
    }
};
