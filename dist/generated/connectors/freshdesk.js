export default {
    "name": "Freshdesk",
    "mcp": {
        "url": "https://{subdomain}.freshdesk.com/mcp",
        "accepts": [
            {
                "credential": "api_key",
                "send": {
                    "header": "Authorization",
                    "value": "{token}"
                }
            }
        ]
    },
    "credentials": {
        "api_key": {
            "type": "secret",
            "label": "Freshdesk API key",
            "permissions": "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Your personal API key, shown below the change-password section of your profile settings in the Freshdesk support portal."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "subdomain",
            "label": "Freshdesk subdomain",
            "placeholder": "acme",
            "help": "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.",
            "pattern": "^[A-Za-z0-9-]+$"
        }
    ]
};
export const preset = { "name": "Freshdesk", "mcp": { "url": "https://{subdomain}.freshdesk.com/mcp", "auth": [] } };
