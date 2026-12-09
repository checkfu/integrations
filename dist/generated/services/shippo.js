export default {
    "format": 1,
    "id": "shippo",
    "name": "Shippo",
    "reference": {
        "domain": "goshippo.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Shippo API token",
                "permissions": "Acts on the Shippo account that issued the token. A live token can use live carrier accounts and purchase labels. A test token accesses test data and labels.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Shippo API token",
                        "secret": true,
                        "help": "Generate a test key in Developer keys in the Shippo API Portal to try this integration. Use an account on API version 2018-02-08, which the reference documents for this check."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Shippo MCP",
                "permissions": "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting.",
                "discover": "https://mcp.shippo.com",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "url": "https://docs.goshippo.com/api-reference/overview",
                "description": "https://docs.goshippo.com/spec/shippoapi/public-api.yaml",
                "document_operations": [
                    "ListOrders"
                ],
                "base_url": "https://api.goshippo.com",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "ShippoToken {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /carrier_accounts?results=1",
                    "response_fields": [
                        "results"
                    ]
                },
                "actions": [
                    {
                        "name": "list_carrier_accounts",
                        "request": "GET /carrier_accounts?results=1",
                        "summary": "List the first carrier account connected to the Shippo account.",
                        "response_media_type": "application/json"
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.shippo.com",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "key": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.goshippo.com/guides/authentication.md",
                    "https://support.goshippo.com/hc/en-us/articles/360026412791-Managing-Your-API-Tokens-in-Shippo"
                ]
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.goshippo.com/api-reference/carrier-accounts/list-all-carrier-accounts.md",
                    "https://docs.goshippo.com/api-reference/overview",
                    "https://docs.goshippo.com/api-concepts/api-versioning",
                    "https://docs.goshippo.com/spec/shippoapi/public-api.yaml"
                ],
                "quote": "Returns a list of all carrier accounts connected to your Shippo account."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.goshippo.com/guides/mcp-server-setup.md",
                    "https://mcp.shippo.com/.well-known/oauth-protected-resource",
                    "https://goshippo.com/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.goshippo.com/tracking/webhook-security.md",
                    "https://docs.goshippo.com/tracking/creating-webhooks.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.shippo_owner_token_receipt",
                "detail": "The documented paginated check reads at most one carrier account and returns credential status without exposing an account identifier. The endpoint returned 401 without a token. The full OpenAPI document exceeds the host's compiled-tool limit. The curated carrier read gives the host a bounded setup entry. A successful receipt with an owner token and a browser setup journey remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.shippo_owner_consent",
                "detail": "Anonymous initialization returned an OAuth challenge. The resource and issuer advertised dynamic client registration and S256. Actual registration, user consent, a scoped read, and revocation need a Shippo account."
            },
            {
                "surface": "events",
                "needs": "events.shippo_signed_delivery_and_removal",
                "detail": "Shippo documents subscription create and removal, query tokens and HMAC. Shippo requires account-owner setup for HMAC. A vendor-signed delivery and an owned create, replay and cleanup receipt remain unverified."
            }
        ]
    }
};
