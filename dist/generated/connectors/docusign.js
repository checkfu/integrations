export default {
    "name": "Docusign eSignature",
    "mcp": {
        "url": "https://{environment.mcp}/mcp",
        "accepts": [
            {
                "credential": "oauth_app"
            }
        ]
    },
    "credentials": {
        "oauth_app": {
            "type": "oauth",
            "label": "Sign in with your own Docusign integration key",
            "permissions": "Access to Docusign eSignature as the person who signs in, through the MCP tools and the API, within the scopes requested. Docusign says the integration key is the client ID and the secret key proves the app. The signature scope covers eSignature.",
            "authorization_url": "https://{environment.account}/oauth/auth",
            "token_url": "https://{environment.account}/oauth/token",
            "scopes": [
                "signature"
            ],
            "client_auth": "client_secret_basic",
            "client": {
                "setup": [
                    "In the Docusign developer account, open Apps and Keys and add an app. Its integration key is the client ID.",
                    "Under Authentication, add a secret key and copy it when it is shown. Docusign shows its full value only once.",
                    "Add this as a redirect URI on the app: {redirect_url}",
                    "Copy the integration key and the secret key into the boxes below.",
                    "For the MCP server, Docusign says a production account must request that the integration key be allowed before it can connect."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "environment",
            "label": "Environment",
            "choices": [
                {
                    "value": "production",
                    "label": "Production",
                    "hosts": {
                        "account": "account.docusign.com",
                        "mcp": "mcp.docusign.com",
                        "api": "www.docusign.net"
                    }
                },
                {
                    "value": "demo",
                    "label": "Demo",
                    "hosts": {
                        "account": "account-d.docusign.com",
                        "mcp": "mcp-d.docusign.com",
                        "api": "demo.docusign.net"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "Docusign eSignature", "mcp": { "url": "https://{environment.mcp}/mcp", "auth": [] } };
