export default {
    "name": "Help Scout",
    "mcp": {
        "url": "https://mcp.helpscout.net/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_oauth"
            }
        ]
    },
    "credentials": {
        "mcp_oauth": {
            "type": "oauth_discovered",
            "label": "Sign in with Help Scout (MCP server)",
            "permissions": "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.",
            "discover": "https://mcp.helpscout.net/mcp",
            "registration": "dynamic"
        }
    }
};
export const preset = { "name": "Help Scout", "mcp": { "url": "https://mcp.helpscout.net/mcp", "auth": ["oauth"] } };
