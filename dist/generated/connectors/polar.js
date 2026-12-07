export default {
    "name": "Polar",
    "mcp": {
        "url": "https://mcp.polar.sh/mcp/polar-mcp",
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
            "label": "Sign in with Polar",
            "permissions": "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://mcp.polar.sh/mcp/polar-mcp"
        },
        "access_token": {
            "type": "secret",
            "label": "Organization access token",
            "permissions": "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.",
            "fields": [
                {
                    "id": "token",
                    "label": "Organization access token",
                    "secret": true,
                    "placeholder": "polar_oat_...",
                    "help": "Create one in your organization's settings in Polar. A sandbox token is separate from a production token; this entry covers production."
                }
            ]
        }
    }
};
export const preset = { "name": "Polar", "mcp": { "url": "https://mcp.polar.sh/mcp/polar-mcp", "auth": ["bearer", "oauth"] } };
