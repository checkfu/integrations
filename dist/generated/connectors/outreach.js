export default {
    "name": "Outreach",
    "mcp": {
        "url": "https://api.outreach.io/mcp",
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
            "label": "Sign in to Outreach",
            "permissions": "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.",
            "discover": "https://api.outreach.io/mcp",
            "registration": "dynamic"
        }
    }
};
export const preset = { "name": "Outreach", "mcp": { "url": "https://api.outreach.io/mcp", "auth": ["oauth"] } };
