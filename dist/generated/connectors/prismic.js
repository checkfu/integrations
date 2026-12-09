export default {
    "name": "Prismic",
    "mcp": {
        "url": "https://mcp.prismic.io/mcp",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "machine_token",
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
            "label": "Sign in to Prismic",
            "permissions": "Access follows the signed-in user's repository memberships and roles.",
            "discover": "https://mcp.prismic.io/mcp",
            "registration": "dynamic"
        },
        "machine_token": {
            "type": "secret",
            "label": "Prismic machine user token",
            "permissions": "Access follows the machine user's role in the repository for which support has been enabled.",
            "fields": [
                {
                    "id": "token",
                    "label": "Machine user token",
                    "secret": true,
                    "help": "Have a repository administrator enable non-interactive access and create a machine user token."
                }
            ]
        }
    }
};
export const preset = { "name": "Prismic", "mcp": { "url": "https://mcp.prismic.io/mcp", "auth": ["bearer", "oauth"] } };
