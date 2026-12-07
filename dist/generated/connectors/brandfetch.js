export default {
    "name": "Brandfetch",
    "mcp": {
        "url": "https://mcp.brandfetch.io/mcp",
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
            "label": "Sign in to Brandfetch",
            "discover": "https://mcp.brandfetch.io/mcp",
            "registration": "dynamic",
            "token_url": "https://developers.brandfetch.com/api/oauth/token",
            "permissions": "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.",
            "client": {
                "setup": [
                    "Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.",
                    "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "brand_domain",
            "label": "Brand domain",
            "placeholder": "brandfetch.com",
            "pattern": "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
            "help": "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain."
        }
    ]
};
export const preset = { "name": "Brandfetch", "mcp": { "url": "https://mcp.brandfetch.io/mcp", "auth": ["oauth"] } };
