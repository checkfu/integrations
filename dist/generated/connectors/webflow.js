export default {
    "name": "Webflow",
    "mcp": {
        "url": "https://mcp.webflow.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "app"
            }
        ]
    },
    "credentials": {
        "app": {
            "type": "oauth",
            "label": "Sign in with your Webflow app",
            "permissions": "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.",
            "authorization_url": "https://webflow.com/oauth/authorize",
            "token_url": "https://api.webflow.com/oauth/access_token",
            "scopes": [
                "sites:read"
            ],
            "client": {
                "setup": [
                    "Register a Data Client App in your Webflow workspace.",
                    "Set its redirect URI to: {redirect_url}",
                    "Choose the scopes the agent should have.",
                    "Copy the client ID and client secret into the boxes below."
                ]
            }
        }
    }
};
export const preset = { "name": "Webflow", "mcp": { "url": "https://mcp.webflow.com/mcp", "auth": [] } };
