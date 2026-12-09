export default {
    "format": 1,
    "id": "prismic",
    "name": "Prismic",
    "reference": {
        "domain": "prismic.io",
        "categories": [
            "cms"
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Prismic",
                "permissions": "Access follows the signed-in user's repository memberships and roles.",
                "discover": "https://mcp.prismic.io/mcp",
                "registration": "dynamic"
            },
            "machine_token": {
                "type": "secret",
                "label": "Prismic machine user token",
                "permissions": "Access follows the machine user's role in the repository for which support has been enabled.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Machine user token",
                        "secret": true,
                        "help": "Have a repository administrator enable non-interactive access and create a machine user token."
                    }
                ]
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://mcp.prismic.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "machine_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://prismic.io/docs/mcp",
                    "https://mcp.prismic.io/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.prismic.io/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_oauth_tool_listing",
                "detail": "Anonymous initialization returned a 401 Bearer challenge with matching protected-resource metadata. The authorization server advertises dynamic registration and S256. Verify owner consent and authenticated tool listing with a repository account. Machine access requires a separately enabled repository and an owner-issued token."
            }
        ]
    }
};
