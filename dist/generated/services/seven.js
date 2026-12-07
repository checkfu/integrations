export default {
    "format": 1,
    "id": "seven",
    "name": "seven",
    "reference": {
        "domain": "seven.io",
        "categories": [
            "communications"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "seven balance API key",
                "permissions": "Create a live API key with only the balance permission to read the account balance.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create the key in Developer → API Access and select the balance permission."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to seven MCP",
                "permissions": "The hosted MCP can use the seven account scopes approved during sign-in.",
                "discover": "https://mcp.seven.io/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/seven-io/api-schemes/master/json/openapi.json",
                "base_url": "https://gateway.seven.io/api",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /balance",
                    "response_fields": [
                        "amount",
                        "currency"
                    ]
                },
                "actions": [
                    {
                        "name": "get_balance",
                        "request": "GET /balance",
                        "summary": "Read the amount and currency of the current account balance.",
                        "response_media_type": "application/json"
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.seven.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.seven.io/en/rest-api/authentication"
                ],
                "quote": "Send your API request with your API key in the X-Api-Key header"
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://help.seven.io/en/developer/where-do-i-find-my-api-key"
                ],
                "quote": "Permissions: scopes you can toggle individually (sms, contacts, balance, etc.)"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.seven.io/en/rest-api/endpoints/account"
                ],
                "quote": "Accept: application/json"
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/seven-io/api-schemes/master/json/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.seven.io/en/mcp",
                    "https://mcp.seven.io/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.seven.io/.well-known/oauth-authorization-server"
                ],
                "quote": "https://mcp.seven.io/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.seven.io/en/rest-api/webhooks",
                    "https://docs.seven.io/en/rest-api/endpoints/webhooks"
                ],
                "quote": "All webhooks to your server are signed with the signing key of your account."
            },
            "signing_algorithm": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.seven.io/en/rest-api/signing"
                ],
                "quote": "SHA256 HMAC algorithm"
            },
            "signing_input": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.seven.io/en/rest-api/signing"
                ],
                "quote": "the full URL of your endpoint and the MD5 hash of the unmodified request body"
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.canonical_signature",
                "detail": "POST /api/hooks registers events such as sms_mo and dlr. DELETE /api/hooks removes a registration. Delivery verification needs the timestamp, nonce, method, full URL, and MD5 of the raw body for X-Signature. The receiver must enforce a 30-second timestamp window and reject reused nonces. The catalog verifier cannot reproduce this scheme."
            }
        ]
    }
};
