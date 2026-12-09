export default {
    "format": 1,
    "id": "highlevel",
    "name": "HighLevel",
    "reference": {
        "domain": "gohighlevel.com",
        "categories": [
            "crm",
            "marketing"
        ],
        "settings": [
            {
                "id": "location_id",
                "label": "Sub-account location ID",
                "help": "Find the Location ID in the sub-account's Business Profile settings."
            }
        ],
        "credentials": {
            "private_token": {
                "type": "secret",
                "label": "Private Integration token",
                "permissions": "Select locations.readonly to read the sub-account's location.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private Integration token",
                        "secret": true
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to HighLevel MCP",
                "discover": "https://services.leadconnectorhq.com/mcp/openai/v2",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/GoHighLevel/highlevel-api-docs/main/apps/locations.json",
                "document_operations": [
                    "get_location"
                ],
                "base_url": "https://services.leadconnectorhq.com",
                "accepts": [
                    {
                        "credential": "private_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json",
                    "Version": "2021-07-28"
                },
                "check": {
                    "request": "GET /locations/{location_id}",
                    "account": "{location.id}"
                },
                "actions": [
                    {
                        "name": "get_location",
                        "request": "GET /locations/{location_id}",
                        "summary": "Read the selected sub-account location."
                    }
                ]
            },
            "mcp": {
                "url": "https://services.leadconnectorhq.com/mcp/openai/v2",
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
                    "https://marketplace.gohighlevel.com/docs/Authorization/PrivateIntegrationsToken/index.html"
                ],
                "quote": "Authorization: Bearer <YOUR PRIVATE INTEGRATION TOKEN>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://marketplace.gohighlevel.com/docs/2021-07-28/ghl/locations/get-location/",
                    "https://raw.githubusercontent.com/GoHighLevel/highlevel-api-docs/main/apps/locations.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://marketplace.gohighlevel.com/docs/other/mcp/",
                    "https://services.leadconnectorhq.com/mcp/openai/.well-known/oauth-protected-resource",
                    "https://services.leadconnectorhq.com/.well-known/oauth-authorization-server/mcp/openai"
                ],
                "quote": "https://services.leadconnectorhq.com/mcp/openai/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://marketplace.gohighlevel.com/docs/webhook/WebhookIntegrationGuide/"
                ],
                "quote": "base64-encoded Ed25519 signature of the raw request body"
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.ed25519_rotation",
                "detail": "Qualification requires a signed vendor fixture and support for the published Ed25519 keys during rotation."
            }
        ]
    }
};
