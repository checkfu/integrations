export default {
    "name": "Crunchbase",
    "mcp": {
        "url": "https://mcp.crunchbase.com",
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
            "label": "Sign in to Crunchbase MCP",
            "discover": "https://mcp.crunchbase.com",
            "registration": "client_id_document",
            "permissions": "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.",
            "client": {
                "setup": [
                    "Use a client with a published Client ID Metadata Document and complete the browser consent flow.",
                    "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."
                ]
            }
        }
    }
};
export const preset = { "name": "Crunchbase", "mcp": { "url": "https://mcp.crunchbase.com", "auth": ["oauth"] } };
