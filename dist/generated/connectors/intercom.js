export default {
    "name": "Intercom",
    "mcp": {
        "url": "https://{region.mcp}/mcp",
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
            "label": "Sign in with Intercom",
            "permissions": "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.",
            "discover": "https://{region.mcp}/mcp"
        },
        "access_token": {
            "type": "secret",
            "label": "Access token",
            "permissions": "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.",
            "fields": [
                {
                    "id": "token",
                    "label": "Access token",
                    "secret": true,
                    "help": "In the Developer Hub (app.intercom.com/a/apps/_/developer-hub), open your app, then Configure, then Authentication, and copy the Access Token. Intercom says to treat it like a password and not to give it to a third party."
                }
            ]
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Region",
            "choices": [
                {
                    "value": "us",
                    "label": "US",
                    "hosts": {
                        "mcp": "mcp.intercom.com",
                        "api": "api.intercom.io",
                        "app": "app.intercom.com"
                    }
                },
                {
                    "value": "eu",
                    "label": "EU",
                    "hosts": {
                        "mcp": "mcp.eu.intercom.com",
                        "api": "api.eu.intercom.io",
                        "app": "app.eu.intercom.com"
                    }
                },
                {
                    "value": "au",
                    "label": "Australia",
                    "surfaces": [
                        "api",
                        "events"
                    ],
                    "hosts": {
                        "api": "api.au.intercom.io",
                        "app": "app.au.intercom.com"
                    }
                }
            ],
            "default": "us"
        }
    ]
};
export const preset = { "name": "Intercom", "mcp": { "url": "https://{region.mcp}/mcp", "auth": ["bearer", "oauth"] } };
