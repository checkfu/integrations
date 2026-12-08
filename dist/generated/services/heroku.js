export default {
    "format": 1,
    "id": "heroku",
    "name": "Heroku",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "heroku.com",
        "categories": [
            "hosting",
            "infrastructure"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Heroku API bearer token",
                "permissions": "Heroku's read-only OAuth identity scope is sufficient for the signed-in account read. Heroku recommends OAuth for third-party applications.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API bearer token",
                        "secret": true
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Heroku app webhook signing secret",
                "permissions": "Used only to verify notifications from this webhook subscription.",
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
                "url": "https://devcenter.heroku.com/articles/platform-api-reference#account-info",
                "base_url": "https://api.heroku.com",
                "headers": {
                    "Accept": "application/vnd.heroku+json; version=3"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /account",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_account",
                        "request": "GET /account",
                        "summary": "Read the authenticated account's profile, including contact details and account settings."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Permission to manage the intended app's webhook subscriptions.",
                "setup": [
                    "Subscribe the app to the api:app entity using this HTTPS callback URL: {events_url}",
                    "Set or save the signing secret when creating the subscription.",
                    "Select app.update on the receiver. The api:app subscription also sends other app actions.",
                    "Use the sync notification level if Heroku should retry failed deliveries."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "Heroku-Webhook-Hmac-SHA256",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.resource}.{body.action}",
                "event_id": "{body.id}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "field_formats": {
                    "id": "uuid"
                },
                "types": [
                    {
                        "type": "app.update",
                        "summary": "An app's metadata was updated."
                    }
                ],
                "examples": [
                    {
                        "name": "Synthetic app update signed with Heroku's published Ruby verification formula",
                        "source": "https://devcenter.heroku.com/articles/app-webhooks#securing-webhook-requests",
                        "secret": "test-heroku-webhook-secret",
                        "at": "2026-12-07T00:00:00Z",
                        "headers": {
                            "Heroku-Webhook-Hmac-SHA256": "e3nlvxrPCGrzWobgkB9PjR2frVt3t0SQjfFKNIqeEI0="
                        },
                        "body": "{\"action\":\"update\",\"resource\":\"app\",\"id\":\"d472a8bb-1a3c-4f78-aad1-995e6d0022ec\",\"created_at\":\"2026-12-07T00:00:00Z\",\"data\":{\"id\":\"096370c8-f3ad-4e20-a309-fb4f06ec0a89\"},\"webhook_metadata\":{\"event\":{\"id\":\"d472a8bb-1a3c-4f78-aad1-995e6d0022ec\",\"include\":\"api:app\"}}}",
                        "expected": {
                            "proof": "signature",
                            "event": "app.update",
                            "id": "d472a8bb-1a3c-4f78-aad1-995e6d0022ec",
                            "account": null
                        }
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://devcenter.heroku.com/articles/platform-api-reference#account-info",
                    "https://devcenter.heroku.com/articles/oauth"
                ],
                "quote": "Accept: application/vnd.heroku+json; version=3"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://devcenter.heroku.com/articles/app-webhooks",
                    "https://devcenter.heroku.com/articles/app-webhooks-schema"
                ],
                "quote": "Heroku-Webhook-Hmac-SHA256"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://devcenter.heroku.com/articles/heroku-remote-mcp-server",
                    "https://mcp.heroku.com/.well-known/oauth-protected-resource",
                    "https://mcp.heroku.com/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.heroku_owner_read",
                "detail": "Confirm the account profile read with a test user's token."
            },
            {
                "surface": "events",
                "needs": "events.heroku_live_subscription",
                "detail": "Verify a genuine app update and managed creation and removal. The app webhook reference uses a distinct versioned Accept header."
            },
            {
                "surface": "mcp",
                "needs": "mcp.heroku_client_registration",
                "detail": "Public metadata advertises dynamic client registration. Confirm registration and consent through a general MCP client before enabling the catalog connection."
            }
        ]
    }
};
