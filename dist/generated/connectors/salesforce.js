export default {
    "name": "Salesforce",
    "mcp": {
        "url": "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all",
        "accepts": [
            {
                "credential": "app"
            }
        ]
    },
    "credentials": {
        "app": {
            "type": "oauth",
            "label": "Sign in with your external client app",
            "permissions": "What the signed-in Salesforce user can already see and change, limited by the app's OAuth scopes (Access MCP servers, and Perform requests at any time for renewal). Salesforce applies the user's field-level security, object permissions and sharing rules to every tool call.",
            "authorization_url": "https://{my_domain}.my.salesforce.com/services/oauth2/authorize",
            "token_url": "https://{my_domain}.my.salesforce.com/services/oauth2/token",
            "scopes": [
                "mcp_api",
                "refresh_token"
            ],
            "client": {
                "setup": [
                    "In Salesforce, open Setup, search for External Client App Manager, and choose New External Client App. Connected apps cannot be used for the MCP servers.",
                    "Fill in the basic information, expand API (Enable OAuth Settings), and check Enable OAuth.",
                    "Enter this address as the Callback URL: {redirect_url}",
                    "Add the OAuth scopes Access MCP servers (mcp_api) and Perform requests at any time (refresh_token).",
                    "In the Security section, select Issue JSON Web Token (JWT)-based access tokens for named users, and deselect the other options that do not need Salesforce support to change.",
                    "Choose Create. The app can take up to 30 minutes to start working.",
                    "Under Settings, then OAuth Settings, choose Consumer Key and Secret. Copy the consumer key into the Client ID box below. If you turned on Require Secret for Web Server Flow, copy the consumer secret too.",
                    "In Setup, search for MCP Servers and enable the SObject server you want. Standard servers are disabled until an administrator enables them."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "my_domain",
            "label": "My Domain name",
            "placeholder": "mycompany",
            "help": "The first part of your org's My Domain address. If your org is at mycompany.my.salesforce.com, enter mycompany. In Setup, search for My Domain to see it.",
            "pattern": "^[a-zA-Z0-9][a-zA-Z0-9-]*$"
        }
    ]
};
export const preset = { "name": "Salesforce", "mcp": { "url": "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all", "auth": [] } };
