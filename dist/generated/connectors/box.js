export default {
    "name": "Box",
    "mcp": {
        "url": "https://mcp.box.com",
        "registration": "preregistered",
        "accepts": [
            {
                "credential": "mcp_app"
            }
        ]
    },
    "credentials": {
        "mcp_app": {
            "type": "oauth",
            "label": "Sign in with your own Box MCP integration",
            "permissions": "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.",
            "authorization_url": "https://account.box.com/api/oauth2/authorize",
            "token_url": "https://api.box.com/oauth2/token",
            "scopes": [
                "root_readwrite",
                "ai.readwrite",
                "docgen.readwrite"
            ],
            "client": {
                "setup": [
                    "A Box administrator turns on MCP in the Admin Console.",
                    "In the Admin Console, open Integrations, search for Box MCP server and click Configure.",
                    "Under Additional Configuration, click Add Integration Credentials and save the integration.",
                    "Copy the generated Client ID and Client Secret into the boxes below.",
                    "Enter this as the Redirect URI: {redirect_url}",
                    "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."
                ]
            }
        }
    }
};
export const preset = { "name": "Box", "mcp": { "url": "https://mcp.box.com", "auth": [] } };
