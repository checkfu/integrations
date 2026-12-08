export default {
    "format": 1,
    "id": "fullstory",
    "name": "Fullstory",
    "reference": {
        "domain": "fullstory.com",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Fullstory MCP data region",
                "help": "Select the data region of the organization that issued your API key. The REST API uses its global host for both regions.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "mcp": "api.fullstory.com"
                        },
                        "surfaces": [
                            "mcp"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "mcp": "api.eu1.fullstory.com"
                        },
                        "surfaces": [
                            "mcp"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Fullstory API key",
                "permissions": "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In the intended Fullstory organization, open Settings, Integrations, then API Keys. Create a Standard key and save its value."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.fullstory.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "response_fields": [
                        "role"
                    ]
                },
                "actions": [
                    {
                        "name": "get_key_role",
                        "request": "GET /me",
                        "summary": "Read the active API key’s identifying information and role. The role describes the key’s access level."
                    }
                ]
            },
            "mcp": {
                "url": "https://{region.mcp}/mcp/fullstory",
                "accepts": [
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
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.fullstory.com/server/v1/authentication/me/",
                    "https://developer.fullstory.com/server/v1/authentication/getting-started/",
                    "https://developer.fullstory.com/server/v1/getting-started/"
                ],
                "quote": "Authorization: Bearer {YOUR_API_KEY}"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.fullstory.com/mcp/authentication/",
                    "https://developer.fullstory.com/mcp/faq/index.html",
                    "https://developer.fullstory.com/mcp/introduction/",
                    "https://developer.fullstory.com/mcp/limits/"
                ],
                "quote": "Pass the API key as a Bearer token in the Authorization header"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.fullstory_owner_key",
                "detail": "The global identity endpoint requires an active Fullstory key. Check a Standard key from the intended organization and confirm its returned role."
            },
            {
                "surface": "mcp",
                "needs": "mcp.fullstory_regional_owner_key",
                "detail": "Anonymous initialize returned 401 with regional discovery on both public hosts. Verify tools/list with a Standard API key in its own region and account."
            },
            {
                "surface": "mcp",
                "needs": "oauth.fullstory_resource_uri_and_consent",
                "detail": "Both public issuers advertise dynamic registration and S256. The protected-resource records include a protocol-version query parameter. Confirm resource binding and consent before enabling OAuth."
            }
        ]
    }
};
