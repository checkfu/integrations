export default {
    "name": "Linkup",
    "mcp": {
        "url": "https://mcp.linkup.so/mcp",
        "accepts": [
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
        "api_key": {
            "type": "secret",
            "label": "Linkup API key",
            "permissions": "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.",
            "fields": [
                {
                    "id": "token",
                    "label": "Linkup API key",
                    "secret": true,
                    "help": "Create a key in your Linkup account dashboard and send it in the HTTP Authorization header."
                }
            ]
        }
    }
};
export const preset = { "name": "Linkup", "mcp": { "url": "https://mcp.linkup.so/mcp", "auth": ["bearer"] } };
