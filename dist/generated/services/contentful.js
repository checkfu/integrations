export default {
    "format": 1,
    "id": "contentful",
    "name": "Contentful",
    "reference": {
        "domain": "contentful.com",
        "categories": [
            "cms"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.contentful.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://api.contentful.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/me",
                    "account": "{email}"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Contentful",
                "permissions": "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.",
                "discover": "https://mcp.contentful.com/mcp"
            },
            "token": {
                "type": "secret",
                "label": "Contentful personal access token",
                "permissions": "What the token's owner can do in the spaces and environments the token reaches, through requests the app writes itself to the Content Management API.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Create a Content Management API token in the Contentful web app, under Settings, CMA tokens, and copy it when it is shown."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.contentful.com",
                    "https://www.contentful.com/developers/docs/",
                    "https://www.contentful.com/developers/changelog/",
                    "https://www.contentful.com/legal/intellectual-property/trademark-and-brand-use-policy/",
                    "https://www.contentful.com/newsroom/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://www.contentful.com/developers/docs/tools/mcp-server/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://www.contentful.com/developers/docs/tools/mcp-server/"
                ]
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://www.contentful.com/developers/docs/references/content-management-api/overview.md",
                    "https://www.contentful.com/developers/docs/references/authentication.md",
                    "https://www.contentful.com/developers/docs/references/content-management-api/users/get-the-authenticated-user.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://www.contentful.com/developers/docs/extensibility/webhooks/request-verification.md",
                    "https://www.contentful.com/developers/docs/extensibility/webhooks/headers.md"
                ]
            }
        }
    }
};
