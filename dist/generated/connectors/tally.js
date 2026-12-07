export default {
    "name": "Tally",
    "mcp": {
        "url": "https://api.tally.so/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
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
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Tally",
            "permissions": "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://api.tally.so/mcp"
        },
        "api_key": {
            "type": "secret",
            "label": "API key",
            "permissions": "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "placeholder": "tly-...",
                    "help": "Create one in Tally under Settings, then API keys (tally.so/settings/api-keys). It is shown once."
                }
            ]
        }
    }
};
export const preset = { "name": "Tally", "mcp": { "url": "https://api.tally.so/mcp", "auth": ["bearer", "oauth"] } };
