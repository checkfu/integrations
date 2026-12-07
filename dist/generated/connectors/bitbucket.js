export default {
    "name": "Bitbucket Cloud",
    "mcp": {
        "url": "https://mcp.atlassian.com/v2/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "api_token",
                "send": {
                    "basic": {
                        "username": "{email}",
                        "password": "{token}"
                    }
                }
            }
        ]
    },
    "credentials": {
        "api_token": {
            "type": "secret",
            "label": "Atlassian API token",
            "permissions": "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.",
            "fields": [
                {
                    "id": "email",
                    "label": "Atlassian account email",
                    "placeholder": "you@example.com",
                    "help": "The email address of the Atlassian account that owns the token."
                },
                {
                    "id": "token",
                    "label": "API token",
                    "secret": true,
                    "help": "Create an API token with the scopes the agent needs, including the webhook scopes to create webhooks."
                }
            ]
        }
    }
};
export const preset = { "name": "Bitbucket Cloud", "mcp": { "url": "https://mcp.atlassian.com/v2/mcp", "auth": [] } };
