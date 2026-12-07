export default {
    "name": "SerpApi",
    "mcp": {
        "url": "https://mcp.serpapi.com/mcp",
        "accepts": [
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
        "api_key": {
            "type": "secret",
            "label": "SerpApi API key",
            "permissions": "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Copy the private key from Manage API Key in the SerpApi dashboard."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "location_query",
            "label": "Location name",
            "placeholder": "Austin",
            "pattern": "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$",
            "help": "Enter a city or location name to look up in SerpApi's location catalog."
        }
    ]
};
export const preset = { "name": "SerpApi", "mcp": { "url": "https://mcp.serpapi.com/mcp", "auth": ["bearer"] } };
