export default {
    "name": "seven",
    "mcp": {
        "url": "https://mcp.seven.io/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to seven MCP",
            "permissions": "The hosted MCP can use the seven account scopes approved during sign-in.",
            "discover": "https://mcp.seven.io/mcp",
            "registration": "dynamic"
        }
    }
};
export const preset = { "name": "seven", "mcp": { "url": "https://mcp.seven.io/mcp", "auth": ["oauth"] } };
