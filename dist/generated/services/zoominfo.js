export default {
    "format": 1,
    "id": "zoominfo",
    "name": "ZoomInfo",
    "reference": {
        "domain": "zoominfo.com",
        "categories": [
            "sales"
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to ZoomInfo",
                "permissions": "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements.",
                "discover": "https://mcp.zoominfo.com/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://mcp.zoominfo.com/mcp",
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
                    "https://mcp.zoominfo.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.zoominfo.com/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_oauth_tool_listing",
                "detail": "Anonymous initialize returned a Bearer resource challenge and discovery advertises dynamic registration with S256. Verify consent, entitlement and tool listing with a ZoomInfo account."
            }
        ]
    }
};
