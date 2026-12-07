export default {
    "name": "incident.io",
    "mcp": {
        "url": "https://mcp.incident.io/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "sign_in"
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
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with incident.io",
            "permissions": "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.",
            "discover": "https://mcp.incident.io/mcp"
        },
        "api_key": {
            "type": "secret",
            "label": "API key",
            "permissions": "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.",
            "fields": [
                {
                    "id": "token",
                    "label": "API key",
                    "secret": true,
                    "help": "Create one under Settings, then API keys, in incident.io. The token is shown only once."
                }
            ]
        }
    }
};
export const preset = { "name": "incident.io", "mcp": { "url": "https://mcp.incident.io/mcp", "auth": ["bearer", "oauth"] } };
