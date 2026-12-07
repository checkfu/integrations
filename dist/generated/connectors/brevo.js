export default {
    "name": "Brevo",
    "mcp": {
        "url": "https://mcp.brevo.com/v1/brevo/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_key": {
            "type": "secret",
            "label": "Brevo MCP key",
            "permissions": "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.",
            "fields": [
                {
                    "id": "token",
                    "label": "MCP key",
                    "secret": true,
                    "help": "In Brevo go to Account, then SMTP & API, then API Keys. Click Generate a new API key and turn on Create MCP server API key. Copy the key right away."
                }
            ]
        }
    }
};
export const preset = { "name": "Brevo", "mcp": { "url": "https://mcp.brevo.com/v1/brevo/mcp", "auth": ["bearer"] } };
