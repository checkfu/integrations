export default {
    "name": "Jira",
    "mcp": {
        "url": "https://mcp.atlassian.com/v2/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "mcp_api_token",
                "send": {
                    "basic": {
                        "username": "{email}",
                        "password": "{token}"
                    }
                }
            },
            {
                "credential": "service_account_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Atlassian",
            "permissions": "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.",
            "discover": "https://mcp.atlassian.com/v2/mcp"
        },
        "mcp_api_token": {
            "type": "secret",
            "label": "Personal API token (MCP server)",
            "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.",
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
                    "help": "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs."
                }
            ]
        },
        "service_account_key": {
            "type": "secret",
            "label": "Service account API key (MCP server)",
            "permissions": "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.",
            "fields": [
                {
                    "id": "token",
                    "label": "Service account API key",
                    "secret": true,
                    "help": "An Atlassian admin creates a service account and generates an API key with the required scopes."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "site",
            "label": "Jira site",
            "placeholder": "your-domain",
            "help": "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.",
            "pattern": "^[A-Za-z0-9-]+$"
        }
    ]
};
export const preset = { "name": "Jira", "mcp": { "url": "https://mcp.atlassian.com/v2/mcp", "auth": ["bearer", "oauth"] } };
