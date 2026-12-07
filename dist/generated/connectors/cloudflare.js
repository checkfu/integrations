export default {
    "name": "Cloudflare",
    "mcp": {
        "url": "https://mcp.cloudflare.com/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "api_token",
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
            "label": "Sign in with Cloudflare",
            "permissions": "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.",
            "discover": "https://mcp.cloudflare.com"
        },
        "api_token": {
            "type": "secret",
            "label": "API token",
            "permissions": "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.",
            "fields": [
                {
                    "id": "token",
                    "label": "API token",
                    "secret": true,
                    "placeholder": "cfut_...",
                    "help": "Create a Cloudflare API token with the permissions you need (Cloudflare dashboard, API tokens). It is sent as a bearer token. The connection check calls the user token verification request, so use a user token."
                }
            ]
        }
    }
};
export const preset = { "name": "Cloudflare", "mcp": { "url": "https://mcp.cloudflare.com/mcp", "auth": ["bearer", "oauth"] } };
