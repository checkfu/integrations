export default {
    "name": "Amplitude",
    "mcp": {
        "url": "https://{region.mcp}/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_login"
            }
        ]
    },
    "credentials": {
        "mcp_login": {
            "type": "oauth_discovered",
            "label": "Sign in to Amplitude MCP",
            "discover": "https://{region.mcp}/mcp",
            "registration": "client_id_document",
            "permissions": "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings."
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Amplitude data region",
            "help": "Select the data residency of the organization that granted access.",
            "default": "us",
            "choices": [
                {
                    "value": "us",
                    "label": "US",
                    "hosts": {
                        "api": "developer-api.amplitude.com",
                        "mcp": "mcp.amplitude.com"
                    },
                    "surfaces": [
                        "api",
                        "mcp"
                    ]
                },
                {
                    "value": "eu",
                    "label": "EU",
                    "hosts": {
                        "api": "developer-api.eu.amplitude.com",
                        "mcp": "mcp.eu.amplitude.com"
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
export const preset = { "name": "Amplitude", "mcp": { "url": "https://{region.mcp}/mcp", "auth": ["oauth"] } };
