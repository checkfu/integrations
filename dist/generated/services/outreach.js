export default {
    "format": 1,
    "id": "outreach",
    "name": "Outreach",
    "reference": {
        "domain": "outreach.io",
        "categories": [
            "sales"
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Outreach",
                "permissions": "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.",
                "discover": "https://api.outreach.io/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://api.outreach.io/mcp",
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
                    "https://developers.outreach.io/mcp-server/authentication",
                    "https://support.outreach.io/support/solutions/articles/159000425158-outreach-mcp-server-overview",
                    "https://api.outreach.io/.well-known/oauth-protected-resource",
                    "https://api.outreach.io/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_oauth_tool_listing",
                "detail": "Anonymous initialize returned a Bearer resource challenge. Discovery advertises the MCP audience, dynamic registration and S256. Verify consent and authenticated tool listing with an organization that has enabled MCP."
            }
        ]
    }
};
