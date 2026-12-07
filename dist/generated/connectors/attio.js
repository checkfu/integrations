export default {
    "name": "Attio",
    "mcp": {
        "url": "https://mcp.attio.com/mcp",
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
            "label": "Sign in with Attio",
            "permissions": "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.",
            "discover": "https://mcp.attio.com/mcp"
        }
    }
};
export const preset = { "name": "Attio", "mcp": { "url": "https://mcp.attio.com/mcp", "auth": ["oauth"] } };
