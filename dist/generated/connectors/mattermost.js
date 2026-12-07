export default {
    "name": "Mattermost",
    "mcp": {
        "url": "https://{host}/plugins/mattermost-ai/mcp-server/mcp",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "personal_access_token",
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
            "label": "Sign in with Mattermost",
            "permissions": "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.",
            "discover": "https://{host}/plugins/mattermost-ai/mcp-server/mcp"
        },
        "personal_access_token": {
            "type": "secret",
            "label": "Personal access token",
            "permissions": "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal access token",
                    "secret": true,
                    "help": "A System Admin first enables personal access tokens in System Console > Integrations > Integration Management; by default only System Admins may create them. Sign in as the account the agent should act as, go to Profile > Security > Personal Access Tokens, select Create Token, enter a description and select Save. Copy the token now: Mattermost does not show it again. A bot account's access token, copied when the bot is created under Integrations > Bot Accounts, works the same way."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "host",
            "label": "Mattermost host",
            "placeholder": "chat.example.com",
            "help": "The host name of your Mattermost server's Site URL, without https:// and without a path.",
            "host": {
                "owner_named": true
            }
        }
    ]
};
export const preset = { "name": "Mattermost", "mcp": { "url": "https://{host}/plugins/mattermost-ai/mcp-server/mcp", "auth": ["bearer", "oauth"] } };
