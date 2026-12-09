export default {
    "name": "SparkPost",
    "mcp": {
        "url": "https://{region.mcp}/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to SparkPost MCP",
            "discover": "https://{region.mcp}/mcp",
            "registration": "dynamic",
            "permissions": "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user."
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "SparkPost account region",
            "default": "us",
            "choices": [
                {
                    "value": "us",
                    "label": "United States",
                    "hosts": {
                        "api": "api.sparkpost.com",
                        "mcp": "mcp.sparkpost.com"
                    }
                },
                {
                    "value": "eu",
                    "label": "European Union",
                    "hosts": {
                        "api": "api.eu.sparkpost.com",
                        "mcp": "mcp.eu.sparkpost.com"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "SparkPost", "mcp": { "url": "https://{region.mcp}/mcp", "auth": ["oauth"] } };
