export default {
    "name": "BambooHR",
    "mcp": {
        "url": "https://{subdomain}.bamboohr.com/api/mcp",
        "accepts": [
            {
                "credential": "mcp_token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_token": {
            "type": "secret",
            "label": "BambooHR access token for the MCP server",
            "permissions": "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.",
            "fields": [
                {
                    "id": "token",
                    "label": "Access token",
                    "secret": true,
                    "help": "A token sent as a bearer token. BambooHR says such a token expires after an hour, so paste a fresh one when it stops working."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "subdomain",
            "label": "BambooHR company domain",
            "placeholder": "mycompany",
            "help": "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.",
            "pattern": "^[A-Za-z0-9-]+$"
        }
    ]
};
export const preset = { "name": "BambooHR", "mcp": { "url": "https://{subdomain}.bamboohr.com/api/mcp", "auth": ["bearer"] } };
