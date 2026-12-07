export default {
    "name": "Dropcontact",
    "mcp": {
        "url": "https://mcp.dropcontact.com/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_oauth"
            },
            {
                "credential": "api_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_oauth": {
            "type": "oauth_discovered",
            "label": "Dropcontact MCP OAuth",
            "discover": "https://mcp.dropcontact.com/mcp",
            "registration": "client_id_document",
            "permissions": "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits."
        },
        "api_key": {
            "type": "secret",
            "label": "Dropcontact API key",
            "permissions": "The key grants access to the account and its credits. Enrichment and email verification can consume credits.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Create an API key in the Dropcontact app."
                }
            ]
        }
    }
};
export const preset = { "name": "Dropcontact", "mcp": { "url": "https://mcp.dropcontact.com/mcp", "auth": ["bearer", "oauth"] } };
