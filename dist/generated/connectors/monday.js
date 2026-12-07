export default {
    "name": "monday.com",
    "mcp": {
        "url": "https://mcp.monday.com/mcp",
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
            "label": "Sign in with monday.com",
            "permissions": "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.",
            "discover": "https://mcp.monday.com/mcp"
        },
        "api_token": {
            "type": "secret",
            "label": "Personal API token",
            "permissions": "Everything the token's owner can do in monday.com.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal API token",
                    "secret": true,
                    "help": "In monday.com, click your profile picture, choose Developers, then API token and Show. Account admins can also use Administration, Connections, Personal API token."
                }
            ]
        }
    }
};
export const preset = { "name": "monday.com", "mcp": { "url": "https://mcp.monday.com/mcp", "auth": ["bearer", "oauth"] } };
