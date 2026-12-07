export default {
    "name": "Buffer",
    "mcp": {
        "url": "https://mcp.buffer.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "api_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Buffer",
            "permissions": "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content.",
            "discover": "https://mcp.buffer.com/mcp",
            "registration": "dynamic"
        },
        "api_key": {
            "type": "secret",
            "label": "Buffer personal API key",
            "permissions": "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.",
            "fields": [
                {
                    "id": "token",
                    "label": "Buffer API key",
                    "secret": true,
                    "help": "In a Buffer organization you own, use a verified account and create a personal key under Settings, then API. Select accountRead and postsRead for the documented read queries."
                }
            ]
        }
    }
};
export const preset = { "name": "Buffer", "mcp": { "url": "https://mcp.buffer.com/mcp", "auth": ["bearer", "oauth"] } };
