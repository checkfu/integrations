export default {
    "name": "Mixpanel",
    "mcp": {
        "url": "https://{region.mcp}/mcp",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Mixpanel",
            "permissions": "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.",
            "discover": "https://{region.mcp}/mcp"
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Region",
            "choices": [
                {
                    "value": "us",
                    "label": "US",
                    "hosts": {
                        "mcp": "mcp.mixpanel.com"
                    }
                },
                {
                    "value": "eu",
                    "label": "EU",
                    "hosts": {
                        "mcp": "mcp-eu.mixpanel.com"
                    }
                },
                {
                    "value": "in",
                    "label": "IN",
                    "hosts": {
                        "mcp": "mcp-in.mixpanel.com"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "Mixpanel", "mcp": { "url": "https://{region.mcp}/mcp", "auth": ["oauth"] } };
