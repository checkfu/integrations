export default {
    "name": "PostHog",
    "mcp": {
        "url": "https://mcp.posthog.com/mcp",
        "registration": "client_id_document",
        "accepts": [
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
        "api_key": {
            "type": "secret",
            "label": "Personal API key",
            "permissions": "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal API key",
                    "secret": true,
                    "help": "Create one under Personal API keys in your PostHog account settings, choosing only the scopes you need (the MCP Server preset for the MCP server). The value is shown once. Needs the user:read scope for the connection check."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "PostHog Cloud region",
            "placeholder": "us",
            "help": "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.",
            "pattern": "^(us|eu)$"
        }
    ]
};
export const preset = { "name": "PostHog", "mcp": { "url": "https://mcp.posthog.com/mcp", "auth": ["bearer"] } };
