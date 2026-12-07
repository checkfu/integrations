export default {
    "name": "Zoom",
    "mcp": {
        "url": "https://{region.mcp}/mcp/zoom/streamable",
        "accepts": [
            {
                "credential": "oauth_app"
            }
        ]
    },
    "credentials": {
        "oauth_app": {
            "type": "oauth",
            "label": "Sign in with your own Zoom app",
            "permissions": "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.",
            "authorization_url": "https://zoom.us/oauth/authorize",
            "token_url": "https://zoom.us/oauth/token",
            "scopes": [],
            "client_auth": "client_secret_basic",
            "refresh": {
                "rotates": true
            },
            "client": {
                "setup": [
                    "In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.",
                    "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.",
                    "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.",
                    "Copy the app's client ID and client secret into the boxes below."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "region",
            "label": "Region",
            "choices": [
                {
                    "value": "global",
                    "label": "Global",
                    "hosts": {
                        "mcp": "mcp.zoom.us",
                        "api": "api.zoom.us"
                    }
                },
                {
                    "value": "au",
                    "label": "Australia",
                    "hosts": {
                        "mcp": "mcp-au.zoom.us",
                        "api": "api-au.zoom.us"
                    }
                },
                {
                    "value": "ca",
                    "label": "Canada",
                    "hosts": {
                        "mcp": "mcp-ca.zoom.us",
                        "api": "api-ca.zoom.us"
                    }
                },
                {
                    "value": "eu",
                    "label": "European Union",
                    "hosts": {
                        "mcp": "mcp-eu.zoom.us",
                        "api": "api-eu.zoom.us"
                    }
                },
                {
                    "value": "in",
                    "label": "India",
                    "hosts": {
                        "mcp": "mcp-in.zoom.us",
                        "api": "api-in.zoom.us"
                    }
                },
                {
                    "value": "sa",
                    "label": "Saudi Arabia",
                    "hosts": {
                        "mcp": "mcp-sa.zoom.us",
                        "api": "api-sa.zoom.us"
                    }
                },
                {
                    "value": "sg",
                    "label": "Singapore",
                    "hosts": {
                        "mcp": "mcp-sg.zoom.us",
                        "api": "api-sg.zoom.us"
                    }
                },
                {
                    "value": "us",
                    "label": "United States",
                    "hosts": {
                        "mcp": "mcp-us.zoom.us",
                        "api": "api-us.zoom.us"
                    }
                },
                {
                    "value": "uk",
                    "label": "UK",
                    "hosts": {
                        "api": "api-uk.zoom.us"
                    },
                    "surfaces": [
                        "api",
                        "events"
                    ]
                }
            ]
        }
    ]
};
export const preset = { "name": "Zoom", "mcp": { "url": "https://{region.mcp}/mcp/zoom/streamable", "auth": [] } };
