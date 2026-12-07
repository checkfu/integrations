export default {
    "format": 1,
    "id": "dropcontact",
    "name": "Dropcontact",
    "reference": {
        "domain": "dropcontact.com",
        "categories": [
            "crm",
            "sales"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Dropcontact API key",
                "permissions": "The key grants access to the account and its credits. Enrichment and email verification can consume credits.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create an API key in the Dropcontact app."
                    }
                ]
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "Dropcontact MCP OAuth",
                "discover": "https://mcp.dropcontact.com/mcp",
                "registration": "client_id_document",
                "permissions": "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.dropcontact.com/en/reference/",
                "base_url": "https://api.dropcontact.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Access-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/account/credits",
                    "response_fields": [
                        "credits"
                    ]
                },
                "actions": [
                    {
                        "name": "get_credits",
                        "request": "GET /v1/account/credits",
                        "summary": "Read the remaining Dropcontact credits without consuming any."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.dropcontact.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "from": [
                    "https://developer.dropcontact.com/en/authentication/"
                ],
                "read": "2026-12-07",
                "quote": "The Dropcontact REST API uses an API key in the X-Access-Token request header."
            },
            "api": {
                "from": [
                    "https://developer.dropcontact.com/en/reference/",
                    "https://developer.dropcontact.com/en/credits/",
                    "https://developer.dropcontact.com/en/errors/"
                ],
                "read": "2026-12-07",
                "quote": "No api key received. Please set 'X-Access-Token' header with your api key as value."
            },
            "openapi": {
                "from": [
                    "https://developer.dropcontact.com/openapi.json"
                ],
                "read": "2026-12-07"
            },
            "mcp": {
                "from": [
                    "https://developer.dropcontact.com/en/mcp/"
                ],
                "read": "2026-12-07",
                "quote": "Authorization: Bearer <apiKey>"
            },
            "mcp_registration": {
                "from": [
                    "https://mcp.dropcontact.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.dropcontact.com/.well-known/oauth-authorization-server"
                ],
                "read": "2026-12-07"
            },
            "events": {
                "from": [
                    "https://developer.dropcontact.com/en/webhooks/",
                    "https://developer.dropcontact.com/en/reference/"
                ],
                "read": "2026-12-07"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.full_document_operation_review",
                "detail": "The published OpenAPI document includes the credit read, credit-consuming enrichment, and callback writes. The catalog action exposes only the credit read."
            },
            {
                "surface": "mcp",
                "needs": "mcp.account_authorization",
                "detail": "Public resource and Client ID Metadata Document discovery passed. Account consent, key acceptance and authenticated listing require a Dropcontact account."
            },
            {
                "surface": "events",
                "needs": "events.vendor_webhook_proof",
                "detail": "The vendor documents account-wide default callback setup and per-request callback URLs, plus a source IP allowlist. A body signature or authenticated delivery fixture remains unverified. Setting the account default can replace an existing receiver."
            }
        ]
    }
};
