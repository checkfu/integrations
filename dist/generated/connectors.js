export const connectors = {
    "github": {
        "name": "GitHub",
        "mcp": {
            "url": "https://api.githubcopilot.com/mcp/",
            "transport": "streamable-http",
            "auth": [
                "bearer"
            ]
        }
    },
    "linear": {
        "name": "Linear",
        "mcp": {
            "url": "https://mcp.linear.app/mcp",
            "transport": "streamable-http",
            "auth": [
                "oauth",
                "bearer"
            ],
            "oauthDefaultScopes": [
                "read"
            ]
        }
    },
    "notion": {
        "name": "Notion",
        "mcp": {
            "url": "https://mcp.notion.com/mcp",
            "transport": "streamable-http",
            "auth": [
                "oauth"
            ]
        }
    }
};
