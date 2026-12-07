export default {
    "name": "Customer.io",
    "mcp": {
        "url": "https://{region.mcp}/mcp",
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
            "label": "Customer.io MCP sign-in",
            "discover": "https://{region.mcp}/mcp",
            "registration": "dynamic",
            "permissions": "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings."
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Customer.io data region",
            "default": "us",
            "choices": [
                {
                    "value": "us",
                    "label": "United States",
                    "hosts": {
                        "api": "api.customer.io",
                        "mcp": "mcp.customer.io"
                    }
                },
                {
                    "value": "eu",
                    "label": "European Union",
                    "hosts": {
                        "api": "api-eu.customer.io",
                        "mcp": "mcp-eu.customer.io"
                    }
                }
            ]
        },
        {
            "id": "campaign_id",
            "label": "Automation ID",
            "help": "Select the numeric ID of an existing automation in the connected workspace.",
            "placeholder": "42",
            "pattern": "^[1-9][0-9]{0,18}$"
        }
    ]
};
export const preset = { "name": "Customer.io", "mcp": { "url": "https://{region.mcp}/mcp", "auth": ["oauth"] } };
