export default {
    "name": "Front",
    "mcp": {
        "url": "https://mcp.frontapp.com/mcp",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "mcp_oauth"
            }
        ]
    },
    "credentials": {
        "mcp_oauth": {
            "type": "oauth",
            "label": "Sign in with Front, using your own Front app (MCP server)",
            "permissions": "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.",
            "authorization_url": "https://app.frontapp.com/oauth/authorize",
            "token_url": "https://app.frontapp.com/oauth/token",
            "client_auth": "client_secret_basic",
            "scopes": [
                "feature:mcp"
            ],
            "client": {
                "setup": [
                    "In Front, open Settings, then Company, then Developer, and create an app.",
                    "Add the Front MCP feature to the app and note its client ID and client secret.",
                    "Add this redirect URL: {redirect_url}",
                    "Request only the resource permissions the use needs.",
                    "Copy the client ID and client secret into the boxes below."
                ]
            }
        }
    }
};
export const preset = { "name": "Front", "mcp": { "url": "https://mcp.frontapp.com/mcp", "auth": [] } };
