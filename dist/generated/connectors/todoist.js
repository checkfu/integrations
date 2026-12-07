export default {
    "name": "Todoist",
    "mcp": {
        "url": "https://ai.todoist.net/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Todoist",
            "permissions": "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://ai.todoist.net/mcp"
        }
    }
};
export const preset = { "name": "Todoist", "mcp": { "url": "https://ai.todoist.net/mcp", "auth": ["oauth"] } };
