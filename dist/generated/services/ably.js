export default {
    "format": 1,
    "id": "ably",
    "name": "Ably",
    "reference": {
        "domain": "ably.com",
        "categories": [
            "infrastructure",
            "communications"
        ],
        "credentials": {
            "control_token": {
                "type": "secret",
                "label": "Ably Control API access token",
                "permissions": "Create a dedicated Control API token with the narrowest available capabilities. This check reads the token's account identity. The response also contains token capability metadata and its associated user email. Pub/Sub access keys are a separate credential.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Control API access token",
                        "secret": true,
                        "help": "Create a Control API access token for the intended account from the Ably dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://control.ably.net/v1",
                "url": "https://ably.com/docs/platform/account/control-api",
                "accepts": [
                    {
                        "credential": "control_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "account": "{account.id}",
                    "response_fields": [
                        "account.id",
                        "token.id"
                    ]
                }
            },
            "cli": [
                {
                    "name": "Ably CLI",
                    "command": "ably"
                }
            ]
        },
        "sources": {
            "control_api": {
                "read": "2026-12-07",
                "from": [
                    "https://ably.com/docs/platform/account/control-api",
                    "https://ably.com/docs/open-specs/control-v1.yaml"
                ],
                "quote": "https://control.ably.net/v1/me"
            },
            "cli": {
                "read": "2026-12-07",
                "from": [
                    "https://ably.com/docs/platform/tools/cli",
                    "https://ably.com/docs/cli/login"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://ably.com/docs/platform/integrations/webhooks",
                    "https://ably.com/docs/platform/integrations/webhooks/generic"
                ],
                "quote": "Start with the raw bytes of the webhook request body"
            },
            "pubsub": {
                "read": "2026-12-07",
                "from": [
                    "https://ably.com/docs/api/rest-api"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ably_owner_control_token_receipt",
                "detail": "GET /me returned 401 without a token. The OpenAPI response documents the authenticated account ID. An owner-issued token remains unverified. Only the credential check is offered. The broader spec includes reading keys and rules with sensitive configuration and has no qualified import."
            },
            {
                "surface": "events",
                "needs": "events.ably_signed_envelope_and_lifecycle",
                "detail": "Ably documents signing the raw body with the secret part of the configured app key. The key header and unenveloped metadata headers are outside that proof. A complete vendor-signed envelope and a bounded create/remove rule journey remain unqualified."
            }
        ]
    }
};
