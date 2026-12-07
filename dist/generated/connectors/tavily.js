export default {
    "name": "Tavily",
    "mcp": {
        "url": "https://mcp.tavily.com/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "mcp_sign_in"
            },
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
        "mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Tavily",
            "permissions": "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option.",
            "discover": "https://mcp.tavily.com/mcp",
            "registration": "client_id_document"
        },
        "api_key": {
            "type": "secret",
            "label": "Tavily API key",
            "permissions": "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.",
            "fields": [
                {
                    "id": "token",
                    "label": "Tavily API key",
                    "secret": true,
                    "help": "Create a key in the intended workspace in the Tavily dashboard. Key management and visibility depend on your workspace role and the organization's key policies."
                }
            ]
        }
    }
};
export const preset = { "name": "Tavily", "mcp": { "url": "https://mcp.tavily.com/mcp", "auth": ["bearer", "oauth"] } };
