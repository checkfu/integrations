export default {
    "name": "Slack",
    "mcp": {
        "url": "https://mcp.slack.com/mcp",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "app"
            }
        ]
    },
    "credentials": {
        "app": {
            "type": "oauth",
            "label": "Sign in with your Slack app",
            "permissions": "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.",
            "authorization_url": "https://slack.com/oauth/v2_user/authorize",
            "token_url": "https://slack.com/api/oauth.v2.user.access",
            "scopes": [
                "canvases:read",
                "canvases:write",
                "channels:history",
                "channels:read",
                "channels:write",
                "chat:write",
                "emoji:read",
                "files:read",
                "files:write",
                "groups:history",
                "groups:read",
                "groups:write",
                "im:history",
                "im:read",
                "im:write",
                "lists:read",
                "lists:write",
                "mpim:history",
                "mpim:read",
                "mpim:write",
                "reactions:read",
                "reactions:write",
                "search:read.files",
                "search:read.im",
                "search:read.mpim",
                "search:read.private",
                "search:read.public",
                "search:read.users",
                "users:read",
                "users:read.email"
            ],
            "scope_separator": ",",
            "client": {
                "setup": [
                    "Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.",
                    "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.",
                    "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}",
                    "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.",
                    "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."
                ]
            },
            "refresh": {
                "rotates": true
            }
        }
    }
};
export const preset = { "name": "Slack", "mcp": { "url": "https://mcp.slack.com/mcp", "auth": [] } };
