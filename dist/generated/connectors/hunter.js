export default {
    "name": "Hunter",
    "mcp": {
        "url": "https://mcp.hunter.io/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "api_key",
                "send": {
                    "header": "X-API-Key",
                    "value": "{token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to Hunter MCP",
            "discover": "https://mcp.hunter.io/mcp",
            "registration": "dynamic"
        },
        "api_key": {
            "type": "secret",
            "label": "Hunter personal API key",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Copy the key from Account, then API."
                }
            ]
        }
    }
};
export const preset = { "name": "Hunter", "mcp": { "url": "https://mcp.hunter.io/mcp", "auth": ["oauth"] } };
