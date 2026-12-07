export default {
    "name": "Discourse",
    "mcp": {
        "url": "https://{host}/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to Discourse MCP",
            "permissions": "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.",
            "discover": "https://{host}/mcp",
            "registration": "client_id_document",
            "client": {
                "setup": [
                    "Ask your forum administrator to enable MCP and allow your OAuth client before signing in."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "host",
            "label": "Discourse forum hostname",
            "placeholder": "forum.example.com",
            "help": "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.",
            "host": {
                "owner_named": true
            }
        }
    ]
};
export const preset = { "name": "Discourse", "mcp": { "url": "https://{host}/mcp", "auth": ["oauth"] } };
