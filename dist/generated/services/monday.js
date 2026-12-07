export default {
    "format": 1,
    "id": "monday",
    "name": "monday.com",
    "reference": {
        "domain": "monday.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.monday.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "graphql",
                "url": "https://api.monday.com/v2",
                "headers": {
                    "API-Version": "2026-10"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with monday.com",
                "permissions": "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.",
                "discover": "https://mcp.monday.com/mcp"
            },
            "api_token": {
                "type": "secret",
                "label": "Personal API token",
                "permissions": "Everything the token's owner can do in monday.com.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "help": "In monday.com, click your profile picture, choose Developers, then API token and Show. Account admins can also use Administration, Connections, Personal API token."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://monday.com",
                    "https://monday.com/newsroom/press-kit/logos",
                    "https://developer.monday.com",
                    "https://monday.com/pricing"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.monday.com/api-reference/docs/build-on-monday-with-ai",
                    "https://developer.monday.com/api-reference/docs/integrate-with-monday-mcp.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.monday.com/api-reference/docs/authentication",
                    "https://developer.monday.com/api-reference/docs/api-versioning.md"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.monday.com/api-reference/docs/authentication",
                    "https://developer.monday.com/apps/docs/oauth"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.monday.com/api-reference/reference/webhooks",
                    "https://developer.monday.com/apps/docs/integration-authorization"
                ]
            }
        }
    }
};
