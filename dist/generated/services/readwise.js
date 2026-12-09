export default {
    "format": 1,
    "id": "readwise",
    "name": "Readwise",
    "reference": {
        "domain": "readwise.io",
        "categories": [
            "documents",
            "productivity"
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Readwise",
                "permissions": "Choose the access granted to your Readwise library and Reader documents during consent.",
                "discover": "https://mcp2.readwise.io/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://mcp2.readwise.io/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            }
        },
        "sources": {
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.readwise.io/tools/mcp",
                    "https://mcp2.readwise.io/.well-known/oauth-protected-resource/mcp",
                    "https://readwise.io/.well-known/oauth-authorization-server/o"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_oauth_tool_listing",
                "detail": "The server publishes the expected audience and dynamic registration issuer. Verify consent and tool listing with a Readwise account."
            }
        ]
    }
};
