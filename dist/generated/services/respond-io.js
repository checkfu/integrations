export default {
    "format": 1,
    "id": "respond-io",
    "name": "Respond.io",
    "reference": {
        "domain": "respond.io",
        "categories": [
            "customer-support",
            "communications"
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Respond.io",
                "permissions": "Authorize one workspace. The hosted server uses the signed-in user's workspace role.",
                "discover": "https://mcp.respond.io/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://mcp.respond.io/mcp",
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
                    "https://respond.io/help/integrations/model-context-protocol-mcp",
                    "https://mcp.respond.io/.well-known/oauth-protected-resource",
                    "https://oauth.respond.io/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_oauth_tool_listing",
                "detail": "Anonymous initialize returned a Bearer resource challenge. The issuer advertises S256 and dynamic registration. Verify authorization and tool listing for a selected workspace."
            }
        ]
    }
};
