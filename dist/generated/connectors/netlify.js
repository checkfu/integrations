export default {
    "name": "Netlify",
    "mcp": {
        "url": "https://mcp.netlify.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Netlify",
            "permissions": "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://mcp.netlify.com/mcp"
        }
    }
};
export const preset = { "name": "Netlify", "mcp": { "url": "https://mcp.netlify.com/mcp", "auth": ["oauth"] } };
