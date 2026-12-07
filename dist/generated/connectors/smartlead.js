export default {
    "name": "Smartlead",
    "mcp": {
        "url": "https://mcp.smartlead.ai/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
            {
                "credential": "admin_api_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to Smartlead MCP",
            "discover": "https://mcp.smartlead.ai/mcp",
            "registration": "dynamic",
            "token_url": "https://server.smartlead.ai/api/mcp-oauth/token",
            "permissions": "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.",
            "client": {
                "setup": [
                    "Use a paid Smartlead account and sign in to Smartlead to approve the connection.",
                    "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."
                ]
            }
        },
        "admin_api_key": {
            "type": "secret",
            "label": "Smartlead admin API key",
            "permissions": "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.",
            "fields": [
                {
                    "id": "token",
                    "label": "Smartlead admin API key",
                    "secret": true,
                    "help": "An account owner or admin on an eligible plan can create a named key under Settings, API Key Management, Admin API Keys. Use a separate key for this connection."
                }
            ]
        }
    }
};
export const preset = { "name": "Smartlead", "mcp": { "url": "https://mcp.smartlead.ai/mcp", "auth": ["bearer", "oauth"] } };
