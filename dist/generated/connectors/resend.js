export default {
    "name": "Resend",
    "mcp": {
        "url": "https://mcp.resend.com/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "api_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Resend",
            "permissions": "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://mcp.resend.com/mcp"
        },
        "api_key": {
            "type": "secret",
            "label": "Resend API key",
            "permissions": "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.",
            "fields": [
                {
                    "id": "key",
                    "label": "API key",
                    "secret": true,
                    "placeholder": "re_...",
                    "help": "Create a key under API Keys in the Resend dashboard. Listing domains, which the connection check does, needs a key that is not limited to sending."
                }
            ]
        }
    }
};
export const preset = { "name": "Resend", "mcp": { "url": "https://mcp.resend.com/mcp", "auth": ["oauth"] } };
