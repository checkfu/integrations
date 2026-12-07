export default {
    "name": "GitLab",
    "mcp": {
        "url": "https://{host}/api/v4/mcp",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "fine_grained_token",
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
            "label": "Sign in with GitLab",
            "permissions": "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.",
            "discover": "https://{host}/api/v4/mcp"
        },
        "fine_grained_token": {
            "type": "secret",
            "label": "Fine-grained personal access token",
            "permissions": "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.",
            "fields": [
                {
                    "id": "token",
                    "label": "Fine-grained personal access token",
                    "secret": true,
                    "help": "In GitLab, select your avatar, then Edit profile, then Access > Personal access tokens, and from Generate token choose Fine-grained token. For the MCP server add the MCP tool resource with Execute. For the API add the User resource with Read, which the connection check (GET /user) needs. Then add each resource the agent should reach; MCP tools need those permissions too. Save the token: GitLab does not show it again after you leave the page."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "host",
            "label": "GitLab host",
            "placeholder": "gitlab.com",
            "help": "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).",
            "host": {
                "suffixes": [
                    "gitlab.com"
                ],
                "owner_named": true
            },
            "default": "gitlab.com"
        }
    ]
};
export const preset = { "name": "GitLab", "mcp": { "url": "https://{host}/api/v4/mcp", "auth": ["bearer", "oauth"] } };
