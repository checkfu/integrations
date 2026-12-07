export default {
    "name": "Gmail",
    "mcp": {
        "url": "https://gmailmcp.googleapis.com/mcp/v1",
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
            "permissions": "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.",
            "discover": "https://gmailmcp.googleapis.com/mcp/v1",
            "registration": "pre_registered",
            "client": {
                "setup": [
                    "Open the Google Cloud console and select or create a project.",
                    "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).",
                    "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.",
                    "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.",
                    "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
                    "Add this authorized redirect URI: {redirect_url}",
                    "Copy the client ID and secret into the boxes below."
                ]
            }
        }
    }
};
export const preset = { "name": "Gmail", "mcp": { "url": "https://gmailmcp.googleapis.com/mcp/v1", "auth": ["oauth"] } };
