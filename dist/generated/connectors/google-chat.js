export default {
    "name": "Google Chat",
    "mcp": {
        "url": "https://chatmcp.googleapis.com/mcp/v1",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with your Google Cloud OAuth client",
            "permissions": "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.",
            "discover": "https://chatmcp.googleapis.com/mcp/v1",
            "registration": "pre_registered",
            "client": {
                "setup": [
                    "Open the Google Cloud console and select or create a project.",
                    "Enable the Google Chat API (chat.googleapis.com) and the Chat MCP API (chatmcp.googleapis.com).",
                    "To send messages, also configure a Chat app: on the Google Chat API Configuration page enter an app name, avatar URL and description, turn Enable interactive features off, and save.",
                    "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). If the audience is External, add yourself as a test user.",
                    "Under Data Access, add the scopes chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate and chat.users.spacesettings (each under https://www.googleapis.com/auth/).",
                    "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
                    "Add this authorized redirect URI: {redirect_url}",
                    "Copy the client ID and secret into the boxes below."
                ]
            }
        }
    }
};
export const preset = { "name": "Google Chat", "mcp": { "url": "https://chatmcp.googleapis.com/mcp/v1", "auth": ["oauth"] } };
