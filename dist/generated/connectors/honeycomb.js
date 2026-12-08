export default {
    "name": "Honeycomb",
    "mcp": {
        "url": "https://{region.mcp}/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to Honeycomb MCP",
            "discover": "https://{region.mcp}/mcp",
            "registration": "client_id_document",
            "permissions": "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.",
            "client": {
                "setup": [
                    "Choose the same region as your Honeycomb team and complete browser consent."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Honeycomb region",
            "default": "us",
            "choices": [
                {
                    "value": "us",
                    "label": "United States",
                    "hosts": {
                        "api": "api.honeycomb.io",
                        "mcp": "mcp.honeycomb.io"
                    }
                },
                {
                    "value": "eu",
                    "label": "European Union",
                    "hosts": {
                        "api": "api.eu1.honeycomb.io",
                        "mcp": "mcp.eu1.honeycomb.io"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "Honeycomb", "mcp": { "url": "https://{region.mcp}/mcp", "auth": ["oauth"] } };
