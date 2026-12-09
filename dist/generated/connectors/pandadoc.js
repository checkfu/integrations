export default {
    "name": "PandaDoc",
    "mcp": {
        "url": "https://{region.mcp}/v1/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_oauth"
            }
        ]
    },
    "credentials": {
        "mcp_oauth": {
            "type": "oauth_discovered",
            "label": "Sign in to PandaDoc MCP",
            "discover": "https://{region.mcp}/v1/mcp",
            "registration": "dynamic",
            "permissions": "Each connection authorizes one PandaDoc workspace under the signed-in user's role. The server advertises read, write, documents:read, documents:edit, and documents:send scopes. Authorized tools can read, create, edit and send documents. Creating production documents uses usage credits.",
            "client": {
                "setup": [
                    "Choose the PandaDoc account's region and consent to the intended workspace in the browser."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "PandaDoc region",
            "help": "Select the region where your PandaDoc account is hosted. Choose Europe if you sign in at app.pandadoc.eu.",
            "choices": [
                {
                    "value": "global",
                    "label": "Global",
                    "hosts": {
                        "api": "api.pandadoc.com",
                        "mcp": "mcp.pandadoc.com"
                    },
                    "surfaces": [
                        "api",
                        "mcp"
                    ]
                },
                {
                    "value": "eu",
                    "label": "Europe",
                    "hosts": {
                        "api": "api.pandadoc.eu",
                        "mcp": "mcp.pandadoc.eu"
                    },
                    "surfaces": [
                        "api",
                        "mcp"
                    ]
                }
            ]
        }
    ]
};
export const preset = { "name": "PandaDoc", "mcp": { "url": "https://{region.mcp}/v1/mcp", "auth": ["oauth"] } };
