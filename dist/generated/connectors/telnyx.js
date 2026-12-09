export default {
    "name": "Telnyx",
    "mcp": {
        "url": "https://api.telnyx.com/v2/mcp",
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
            "label": "Telnyx API v2 key",
            "permissions": "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Use a Telnyx API v2 key issued for the intended organization."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "profile_id",
            "label": "Messaging profile ID",
            "placeholder": "00000000-0000-4000-8000-000000000000",
            "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "help": "Enter the ID of the messaging profile you manage."
        }
    ]
};
export const preset = { "name": "Telnyx", "mcp": { "url": "https://api.telnyx.com/v2/mcp", "auth": ["bearer"] } };
