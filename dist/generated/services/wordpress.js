export default {
    "format": 1,
    "id": "wordpress",
    "name": "WordPress.com",
    "reference": {
        "domain": "wordpress.com",
        "categories": [
            "website-builder"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://public-api.wordpress.com/wpcom/v2/mcp/v1",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://public-api.wordpress.com",
                "accepts": [
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /rest/v1.1/me"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with WordPress.com",
                "permissions": "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.",
                "registration": "dynamic",
                "discover": "https://public-api.wordpress.com/wpcom/v2/mcp/v1"
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your WordPress.com application",
                "permissions": "What the person approves for the owner's application: posts, media and the sites they allow. Access tokens expire after two weeks and WordPress.com documents no renewal key, so the person signs in again. This sign-in works on the API only.",
                "authorization_url": "https://public-api.wordpress.com/oauth2/authorize",
                "token_url": "https://public-api.wordpress.com/oauth2/token",
                "client": {
                    "setup": [
                        "Register an application in the WordPress.com Applications Manager (developer.wordpress.com/apps).",
                        "Add this as its redirect URL: {redirect_url}",
                        "Copy the client ID and the client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://wordpress.com",
                    "https://wordpress.com/press/",
                    "https://automattic.com/tos/",
                    "https://developer.wordpress.com/docs/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.wordpress.com/docs/mcp/",
                    "https://developer.wordpress.com/docs/mcp/connect-custom-mcp-client/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.wordpress.com/docs/mcp/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.wordpress.com/docs/api/getting-started/",
                    "https://developer.wordpress.com/docs/api/rest-api-reference/",
                    "https://developer.wordpress.com/docs/api/oauth2/"
                ]
            }
        }
    }
};
