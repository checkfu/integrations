export default {
    "name": "Sanity",
    "mcp": {
        "url": "https://mcp.sanity.io",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "token",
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
            "label": "Sign in with Sanity",
            "permissions": "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.",
            "discover": "https://mcp.sanity.io"
        },
        "token": {
            "type": "secret",
            "label": "Sanity API token",
            "permissions": "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.",
            "fields": [
                {
                    "id": "token",
                    "label": "API token",
                    "secret": true,
                    "help": "Create a robot token in the project's API settings at sanity.io/manage, with a role that can manage webhooks if you want triggers set up for you."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "project_id",
            "label": "Sanity project ID",
            "placeholder": "abc123xy",
            "help": "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.",
            "pattern": "^[A-Za-z0-9-]+$"
        }
    ]
};
export const preset = { "name": "Sanity", "mcp": { "url": "https://mcp.sanity.io", "auth": ["bearer", "oauth"] } };
