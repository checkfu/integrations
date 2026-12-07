export default {
    "name": "Apify",
    "mcp": {
        "url": "https://mcp.apify.com",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_login"
            },
            {
                "credential": "api_token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_login": {
            "type": "oauth_discovered",
            "label": "Sign in to Apify MCP",
            "discover": "https://mcp.apify.com",
            "registration": "client_id_document",
            "permissions": "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions."
        },
        "api_token": {
            "type": "secret",
            "label": "Apify personal API token",
            "permissions": "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.",
            "fields": [
                {
                    "id": "token",
                    "label": "API token",
                    "secret": true,
                    "help": "In Apify Console, open Settings > API & Integrations. Under Personal API tokens, create a token with the permissions you intend to grant and copy its value."
                }
            ]
        }
    }
};
export const preset = { "name": "Apify", "mcp": { "url": "https://mcp.apify.com", "auth": ["bearer", "oauth"] } };
