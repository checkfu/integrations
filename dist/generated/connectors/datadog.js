export default {
    "name": "Datadog",
    "mcp": {
        "url": "https://mcp.{site}/v1/mcp",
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
            "label": "Sign in with Datadog",
            "permissions": "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.",
            "discover": "https://mcp.{site}/v1/mcp"
        },
        "access_token": {
            "type": "secret",
            "label": "Personal or Service Access Token",
            "permissions": "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.",
            "fields": [
                {
                    "id": "token",
                    "label": "Access token",
                    "secret": true,
                    "help": "In Datadog, create a personal access token (for yourself) or a service access token (for a shared or automated workflow, from a service account), select only the scopes the agent needs, and set an expiration date."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "site",
            "label": "Datadog site",
            "placeholder": "datadoghq.com",
            "help": "The site parameter of your Datadog organization, such as datadoghq.com (US1), us3.datadoghq.com or datadoghq.eu. In Datadog, your site is listed at the top of the My Preferences page. The US1-FED and US2-FED sites are not supported by the MCP server.",
            "host": {
                "suffixes": [
                    "datadoghq.com",
                    "datadoghq.eu"
                ]
            }
        }
    ]
};
export const preset = { "name": "Datadog", "mcp": { "url": "https://mcp.{site}/v1/mcp", "auth": ["bearer", "oauth"] } };
