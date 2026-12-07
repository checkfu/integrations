export default {
    "name": "AgentMail",
    "mcp": {
        "url": "https://mcp.agentmail.to/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_login"
            },
            {
                "credential": "api_key",
                "send": {
                    "header": "x-api-key",
                    "value": "{token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_login": {
            "type": "oauth_discovered",
            "label": "Sign in to AgentMail",
            "discover": "https://mcp.agentmail.to/mcp",
            "registration": "dynamic",
            "permissions": "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client."
        },
        "api_key": {
            "type": "secret",
            "label": "AgentMail API key",
            "permissions": "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Create an organization-scoped key from API Keys in the AgentMail Console."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "AgentMail API region",
            "help": "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.",
            "default": "us",
            "choices": [
                {
                    "value": "us",
                    "label": "United States",
                    "hosts": {
                        "api": "api.agentmail.to"
                    },
                    "surfaces": [
                        "api"
                    ]
                },
                {
                    "value": "eu",
                    "label": "European Union",
                    "hosts": {
                        "api": "api.agentmail.eu"
                    },
                    "surfaces": [
                        "api"
                    ]
                }
            ]
        }
    ]
};
export const preset = { "name": "AgentMail", "mcp": { "url": "https://mcp.agentmail.to/mcp", "auth": ["oauth"] } };
