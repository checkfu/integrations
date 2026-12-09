export default {
    "name": "Trigger.dev",
    "mcp": {
        "url": "https://mcp.trigger.dev/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "personal_token",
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
            "label": "Sign in to Trigger.dev",
            "permissions": "Reads or manages project resources with the signed-in user's access and organization policy.",
            "discover": "https://mcp.trigger.dev/mcp",
            "registration": "dynamic"
        },
        "personal_token": {
            "type": "secret",
            "label": "Trigger.dev personal access token",
            "permissions": "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal access token",
                    "secret": true
                }
            ]
        }
    }
};
export const preset = { "name": "Trigger.dev", "mcp": { "url": "https://mcp.trigger.dev/mcp", "auth": ["bearer", "oauth"] } };
