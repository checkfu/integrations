export default {
    "format": 1,
    "id": "hunter",
    "name": "Hunter",
    "reference": {
        "domain": "hunter.io",
        "categories": [
            "email",
            "sales"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Hunter personal API key",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy the key from Account, then API."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Hunter MCP",
                "discover": "https://mcp.hunter.io/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://hunter.io/openapi.json",
                "document_operations": [
                    "listTags"
                ],
                "base_url": "https://api.hunter.io/v2",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-API-KEY",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /account-stats",
                    "account": "{data.id}"
                },
                "actions": [
                    {
                        "name": "count_domain_emails",
                        "request": "GET /email-count?domain={domain}",
                        "summary": "Count the addresses Hunter knows for a domain without returning individual addresses."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.hunter.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-API-Key",
                            "value": "{token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://hunter.io/api-documentation#authentication"
                ],
                "quote": "in the X-API-KEY header, or in the Authorization header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://hunter.io/api-documentation#account-stats",
                    "https://hunter.io/api-documentation#email-count",
                    "https://hunter.io/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://hunter.io/api-documentation#mcp-authentication"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://hunter.io/api-documentation#webhook-deliveries-identity"
                ],
                "quote": "Hunter does not sign the requests: there is no signature header and no secret."
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.path_token",
                "detail": "The vendor recommends a random token in the callback path. A message ID can recur in multiple deliveries and identifies the message only."
            }
        ]
    }
};
