export default {
    "name": "Fullstory",
    "mcp": {
        "url": "https://{region.mcp}/mcp/fullstory",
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
            "label": "Fullstory API key",
            "permissions": "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "In the intended Fullstory organization, open Settings, Integrations, then API Keys. Create a Standard key and save its value."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Fullstory MCP data region",
            "help": "Select the data region of the organization that issued your API key. The REST API uses its global host for both regions.",
            "default": "us",
            "choices": [
                {
                    "value": "us",
                    "label": "US",
                    "hosts": {
                        "mcp": "api.fullstory.com"
                    },
                    "surfaces": [
                        "mcp"
                    ]
                },
                {
                    "value": "eu",
                    "label": "EU",
                    "hosts": {
                        "mcp": "api.eu1.fullstory.com"
                    },
                    "surfaces": [
                        "mcp"
                    ]
                }
            ]
        }
    ]
};
export const preset = { "name": "Fullstory", "mcp": { "url": "https://{region.mcp}/mcp/fullstory", "auth": ["bearer"] } };
