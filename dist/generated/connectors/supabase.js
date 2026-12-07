export default {
    "name": "Supabase",
    "mcp": {
        "url": "https://mcp.supabase.com/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "access_token",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {token}"
                }
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Supabase",
            "permissions": "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only.",
            "discover": "https://mcp.supabase.com/mcp",
            "registration": "dynamic"
        },
        "access_token": {
            "type": "secret",
            "label": "Personal access token",
            "permissions": "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.",
            "fields": [
                {
                    "id": "token",
                    "label": "Personal access token",
                    "secret": true,
                    "placeholder": "sbp_...",
                    "help": "Create one on the access tokens page of the Supabase dashboard."
                }
            ]
        }
    }
};
export const preset = { "name": "Supabase", "mcp": { "url": "https://mcp.supabase.com/mcp", "auth": ["bearer", "oauth"] } };
