export default {
    "format": 1,
    "id": "rudderstack",
    "name": "RudderStack",
    "reference": {
        "domain": "rudderstack.com",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to RudderStack",
                "permissions": "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work.",
                "discover": "https://mcp.rudderstack.com/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://mcp.rudderstack.com/mcp",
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
                    "https://www.rudderstack.com/docs/ai-features/rudderstack-mcp/",
                    "https://www.rudderstack.com/docs/ai-features/rudderstack-mcp/tool-reference/",
                    "https://mcp.rudderstack.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.rudderstack.com/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_oauth_tool_listing",
                "detail": "Anonymous initialize returned the documented Bearer resource challenge. Public discovery returned a registration endpoint and S256. Verify browser consent and a tool list with a workspace member."
            }
        ]
    }
};
