export default {
    "format": 1,
    "id": "tapfiliate",
    "name": "Tapfiliate",
    "reference": {
        "domain": "tapfiliate.com",
        "categories": [
            "marketing"
        ],
        "settings": [
            {
                "id": "program_id",
                "label": "Tapfiliate program ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "help": "Enter the program identifier from the URL of its dashboard page."
            }
        ],
        "credentials": {
            "advertiser_key": {
                "type": "secret",
                "label": "Tapfiliate advertiser API key",
                "permissions": "This key belongs to a user in one advertiser account and inherits that user's permissions. It is not limited to reads or to one program. The catalog operation reads only the selected program.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In the Tapfiliate dashboard, open your user menu, Profile settings, and copy the current API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.tapfiliate.com/1.6",
                "url": "https://developers.tapfiliate.com/",
                "accepts": [
                    {
                        "credential": "advertiser_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /programs/{program_id}/",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_program",
                        "request": "GET /programs/{program_id}/",
                        "summary": "Read the configured Tapfiliate program, including archived status where applicable."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.tapfiliate.com/authentication.md",
                    "https://support.tapfiliate.com/en/articles/17869621-why-the-tapfiliate-api-refuses-your-request",
                    "https://support.tapfiliate.com/en/articles/12793297-how-to-find-account-id-and-api-key"
                ],
                "quote": "The key belongs to your user in one advertiser account and acts with your permissions there."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.tapfiliate.com/api-reference/programs/retrieve-a-program.md",
                    "https://developers.tapfiliate.com/api-reference/programs/list-all-programs.md",
                    "https://developers.tapfiliate.com/api-reference/openapi.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.tapfiliate.com/automation/webhooks.md",
                    "https://support.tapfiliate.com/en/articles/18212376-how-to-connect-tapfiliate-with-n8n"
                ],
                "quote": "A test request sent from the trigger editor has no delivery ID."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.tapfiliate.com/ai/mcp.md",
                    "https://mcp.tapfiliate.com/.well-known/oauth-protected-resource",
                    "https://mcp.tapfiliate.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://mcp.tapfiliate.com/mcp"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.tapfiliate_program_and_projection",
                "detail": "The selected program route requires the account's key and refused an unauthenticated request with 401. The response ID identifies the program only. Owner key acceptance is unverified. The upstream OpenAPI includes writes, so the catalog exposes a setup-bound read."
            },
            {
                "surface": "mcp",
                "needs": "mcp.tapfiliate_issuer_match",
                "detail": "The vendor documents read-only analytics with browser consent and requires a Tapfiliate administrator with API access. Anonymous initialize returns a Bearer challenge. The protected-resource document names mcp.tapfiliate.com as the authorization server, whose metadata identifies api.tapfiliate.com as the issuer. OAuth requires matching metadata. Consent and a real tool call remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.tapfiliate_trigger_proof",
                "detail": "Enable a dashboard trigger with a custom webhook and a receiver-configured authentication header. The documented event and retry delivery headers are claims. A signed delivery proof and API lifecycle for trigger provisioning remain unverified."
            }
        ]
    }
};
