export default {
    "name": "Render",
    "mcp": {
        "url": "https://mcp.render.com/mcp",
        "registration": "preregistered",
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
            "label": "Render API key",
            "permissions": "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "In the Render Dashboard open Account Settings and choose Create API key; the full key is shown only once."
                }
            ]
        }
    }
};
export const preset = { "name": "Render", "mcp": { "url": "https://mcp.render.com/mcp", "auth": ["bearer"] } };
