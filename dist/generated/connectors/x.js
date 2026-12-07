export default {
    "name": "X",
    "mcp": {
        "url": "https://api.x.com/mcp",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "app_bearer",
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
            "label": "Sign in with your X app (MCP server)",
            "permissions": "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.",
            "discover": "https://api.x.com/mcp",
            "registration": "pre_registered",
            "client": {
                "setup": [
                    "In the X Developer Console, create an app (or open an existing one).",
                    "In the app's authentication settings, turn on OAuth 2.0.",
                    "Add this callback URL: {redirect_url}",
                    "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."
                ]
            }
        },
        "app_bearer": {
            "type": "secret",
            "label": "App-only Bearer token",
            "permissions": "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.",
            "fields": [
                {
                    "id": "token",
                    "label": "Bearer token",
                    "secret": true,
                    "help": "Generated for your app in the X Developer Console."
                }
            ]
        }
    }
};
export const preset = { "name": "X", "mcp": { "url": "https://api.x.com/mcp", "auth": ["bearer", "oauth"] } };
