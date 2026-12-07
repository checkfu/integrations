export default {
    "name": "Linear",
    "mcp": {
        "url": "https://mcp.linear.app/mcp",
        "registration": "client_id_document",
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
            "label": "Sign in with Linear",
            "permissions": "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://mcp.linear.app/mcp"
        },
        "api_key": {
            "type": "secret",
            "label": "Personal API key",
            "permissions": "Everything the key's owner can do in Linear, unless the key was created with narrower access.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal API key",
                    "secret": true,
                    "placeholder": "lin_api_...",
                    "help": "Create one in Linear's settings."
                }
            ]
        }
    }
};
export const preset = { "name": "Linear", "mcp": { "url": "https://mcp.linear.app/mcp", "auth": ["bearer", "oauth"] } };
