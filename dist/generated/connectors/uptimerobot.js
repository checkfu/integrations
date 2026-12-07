export default {
    "name": "UptimeRobot",
    "mcp": {
        "url": "https://mcp.uptimerobot.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "read_key",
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
            "label": "Sign in to UptimeRobot MCP",
            "discover": "https://mcp.uptimerobot.com/mcp",
            "registration": "dynamic",
            "permissions": "Select mcp:read for monitoring queries.",
            "client": {
                "setup": [
                    "Select mcp:read to limit the connection to read access."
                ]
            }
        },
        "read_key": {
            "type": "secret",
            "label": "UptimeRobot read-only API key",
            "permissions": "Read the account's monitoring status.",
            "fields": [
                {
                    "id": "token",
                    "label": "Read-only API key",
                    "secret": true
                }
            ]
        }
    }
};
export const preset = { "name": "UptimeRobot", "mcp": { "url": "https://mcp.uptimerobot.com/mcp", "auth": ["bearer", "oauth"] } };
