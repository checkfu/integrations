export default {
    "format": 1,
    "id": "ramp",
    "name": "Ramp",
    "reference": {
        "domain": "ramp.com",
        "categories": [
            "accounting",
            "payments"
        ],
        "settings": [
            {
                "id": "environment",
                "label": "Ramp API environment",
                "choices": [
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "api": "api.ramp.com"
                        }
                    },
                    {
                        "value": "sandbox",
                        "label": "Sandbox",
                        "hosts": {
                            "api": "demo-api.ramp.com"
                        }
                    }
                ],
                "help": "Select the API environment that issued your Ramp token."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Ramp business bearer token",
                "permissions": "Use the business:read scope from a dedicated Ramp developer app in the selected environment.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer access token",
                        "secret": true,
                        "help": "In Company, then Developer, ask an administrator to create a scoped app. Obtain an access token through the selected environment's token endpoint. Use the expires_in value to determine when it must be renewed."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.ramp.com/developer-api",
                "base_url": "https://{environment.api}/developer/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /business",
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ramp.com/openapi/developer-api.json",
                    "https://docs.ramp.com/llms-guides/virtual-cards.txt"
                ],
                "quote": "Unique identifier for the business."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ramp.com/llms-guides/authorization.txt",
                    "https://docs.ramp.com/llms-guides/getting-started.txt"
                ],
                "quote": "Tokens work only in the environment that issued them."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ramp.com/llms-guides/ramp-mcp.txt"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.ramp.com/llms-guides/webhooks.txt"
                ],
                "quote": "hash of the raw request body"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ramp_owner_business_receipt",
                "detail": "Verify the business identity read with an owner-issued business:read token. The credential check returns only the business identifier. The upstream response also contains billing, contact and credit-limit information, so it is not exposed as a named action. Managed token exchange and the full OpenAPI import remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.ramp_client_consent",
                "detail": "Ramp documents a hosted MCP server and approval for redirect URIs used by custom clients. Custom-client registration and owner consent remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.ramp_owner_delivery",
                "detail": "Ramp documents signed delivery and subscription management. Verify a vendor-issued signature and receipt before enabling them."
            }
        ]
    }
};
