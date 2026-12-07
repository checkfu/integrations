export default {
    "name": "Freshservice",
    "mcp": {
        "url": "https://{subdomain}.freshservice.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "mcp_agent_key",
                "send": {
                    "header": "Authorization",
                    "value": "{key}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to Freshservice",
            "discover": "https://{subdomain}.freshservice.com/mcp",
            "registration": "dynamic",
            "permissions": "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.",
            "client": {
                "setup": [
                    "Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.",
                    "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."
                ]
            }
        },
        "mcp_agent_key": {
            "type": "secret",
            "label": "Freshservice individual agent API key",
            "permissions": "For agents using clients without OAuth. Requesters use OAuth.",
            "fields": [
                {
                    "id": "key",
                    "label": "Individual API key",
                    "secret": true,
                    "help": "Copy your own Freshservice agent API key from Profile Settings."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "subdomain",
            "label": "Freshservice subdomain",
            "placeholder": "acme",
            "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
            "help": "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme."
        }
    ]
};
export const preset = { "name": "Freshservice", "mcp": { "url": "https://{subdomain}.freshservice.com/mcp", "auth": ["oauth"] } };
