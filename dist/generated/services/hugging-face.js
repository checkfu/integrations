export default {
    "format": 1,
    "id": "hugging-face",
    "name": "Hugging Face",
    "reference": {
        "domain": "huggingface.co",
        "categories": [
            "infrastructure",
            "documentation"
        ],
        "credentials": {
            "hub_token": {
                "type": "secret",
                "label": "Hugging Face Hub read token",
                "permissions": "Use a read or fine-grained token limited to the repositories you need.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User access token",
                        "secret": true
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Hub webhook secret",
                "fields": [
                    {
                        "id": "token",
                        "label": "Webhook secret",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://huggingface.co/.well-known/openapi.json",
                "base_url": "https://huggingface.co",
                "accepts": [
                    {
                        "credential": "hub_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/whoami-v2",
                    "expect": {
                        "type": "user"
                    },
                    "account": "{name}"
                },
                "actions": [
                    {
                        "name": "list_model_refs",
                        "request": "GET /api/models/{namespace}/{repo}/refs",
                        "summary": "Read branch and tag references for one model repository."
                    }
                ]
            },
            "mcp": {
                "url": "https://huggingface.co/mcp",
                "accepts": [
                    {
                        "credential": "hub_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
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
                "requires": "A Hub account that can create a webhook for the repositories you want to watch.",
                "verify": {
                    "type": "token",
                    "header": "X-Webhook-Secret"
                },
                "event_type": "{body.event.action}.{body.event.scope}",
                "event_id": "{header.Webhook-Id}"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://huggingface.co/docs/hub/en/security-tokens"
                ],
                "quote": "User Access Tokens are the preferred way to authenticate"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://huggingface.co/docs/huggingface_hub/guides/cli#hf-auth-whoami",
                    "https://huggingface.co/.well-known/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://huggingface.co/docs/hub/en/agents-overview",
                    "https://huggingface.co/.well-known/oauth-protected-resource/mcp",
                    "https://huggingface.co/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://huggingface.co/docs/hub/en/webhooks#webhook-secret"
                ],
                "quote": "it will be sent along as an X-Webhook-Secret HTTP header on every request"
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.oauth_query_url",
                "detail": "The documented interactive OAuth setup uses the login query flag. The catalog address uses a Hub access token when sign-in is required."
            },
            {
                "surface": "events",
                "needs": "events.shared_token_fixture",
                "detail": "The header proves possession of the secret. The body and delivery ID are unsigned claims."
            }
        ]
    }
};
