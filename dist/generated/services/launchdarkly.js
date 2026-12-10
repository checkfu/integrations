export default {
    "format": 1,
    "id": "launchdarkly",
    "name": "LaunchDarkly",
    "reference": {
        "domain": "launchdarkly.com",
        "categories": [
            "feature-flags"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.launchdarkly.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://app.launchdarkly.com/api/v2/openapi.json",
                "document_operations": [
                    "getCallerIdentity"
                ],
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/caller-identity"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A webhook with Sign this webhook checked, so that LaunchDarkly sends the X-LD-Signature header. Without signing nothing in a delivery can be verified.",
                "setup": [
                    "In LaunchDarkly, click the gear icon in the left sidebar, open Integrations and find the Webhooks integration.",
                    "Click Add integration to open the Create a webhook panel.",
                    "Enter this as the URL: {events_url}",
                    "Check Sign this webhook, and copy the secret (auto-generated, or one you enter yourself) into the box below.",
                    "Optionally add a policy to select and filter the events. By default a webhook receives all flag change events in the production environment.",
                    "Accept the Integration Terms and Conditions and click Save settings."
                ],
                "subscribe": {
                    "credential": "api_token",
                    "request": "POST /api/v2/webhooks",
                    "body": {
                        "url": "{events_url}",
                        "sign": true,
                        "on": true
                    },
                    "secret": {
                        "from_response": "{secret}"
                    },
                    "id": "{_id}",
                    "unsubscribe": "DELETE /api/v2/webhooks/{subscription_id}",
                    "response_callback_url": "url",
                    "response_example": {
                        "source": "https://launchdarkly.com/docs/api/webhooks/creates-a-webhook",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [],
                        "request": {
                            "method": "POST",
                            "url": "https://app.launchdarkly.com/api/v2/webhooks",
                            "settings": {
                                "host": "app.launchdarkly.com"
                            },
                            "body": {
                                "url": "https://example.com/webhooks",
                                "sign": true,
                                "on": true
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://app.launchdarkly.com/api/v2/webhooks/57be1db38b75bf0772d11384"
                        },
                        "body": {
                            "_id": "57be1db38b75bf0772d11384",
                            "url": "https://example.com/webhooks",
                            "on": true,
                            "secret": "fixture-signing-secret"
                        }
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-LD-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.kind}",
                "event_id": "{body._id}"
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "LaunchDarkly instance",
                "placeholder": "app.launchdarkly.com",
                "help": "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.",
                "host": {
                    "suffixes": [
                        "app.launchdarkly.com",
                        "app.eu.launchdarkly.com",
                        "app.launchdarkly.us"
                    ]
                }
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with LaunchDarkly",
                "permissions": "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.",
                "discover": "https://mcp.launchdarkly.com/mcp"
            },
            "api_token": {
                "type": "secret",
                "label": "API access token",
                "permissions": "A personal or service access token. A personal token is linked to a member's account; a service token is independent of the account that created it and its permissions are fixed once created. Either reaches what the role, custom role or inline policy chosen for the token allows. It works on the REST API.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "In LaunchDarkly, create a personal or service access token and use its Role menu to set what it may do. LaunchDarkly suggests a separate token for each agent or workflow."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves a delivery came from LaunchDarkly for your webhook. Grants no access to LaunchDarkly.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "The secret of a webhook that has Sign this webhook checked. LaunchDarkly can generate it or you can supply your own when you create or edit the webhook."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://launchdarkly.com/docs/api/overview",
                    "https://launchdarkly.com/docs/home/infrastructure/eu",
                    "https://launchdarkly.com/docs/home/infrastructure/federal"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://launchdarkly.com/docs/home/getting-started/mcp-hosted.md",
                    "https://launchdarkly.com/docs/home/account/api.md",
                    "https://launchdarkly.com/docs/api/overview"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://launchdarkly.com/docs/home/getting-started/mcp.md",
                    "https://launchdarkly.com/docs/home/getting-started/mcp-hosted.md",
                    "https://launchdarkly.com/docs/home/getting-started/mcp-local.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://launchdarkly.com/docs/api/overview",
                    "https://launchdarkly.com/docs/api/access-tokens.md",
                    "https://launchdarkly.com/docs/api/other/identify-the-caller.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://launchdarkly.com/docs/home/infrastructure/webhooks",
                    "https://launchdarkly.com/docs/api/webhooks",
                    "https://launchdarkly.com/docs/api/webhooks/creates-a-webhook.md",
                    "https://launchdarkly.com/docs/api/webhooks/delete-webhook.md"
                ]
            }
        }
    }
};
