export default {
    "format": 1,
    "id": "google-tasks",
    "name": "Google Tasks",
    "reference": {
        "domain": "google.com",
        "categories": [
            "productivity"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://tasksmcp.googleapis.com/mcp/v1",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "discovery",
                "description": "https://tasks.googleapis.com/$discovery/rest?version=v1",
                "base_url": "https://tasks.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_sign_in"
                    }
                ],
                "check": {
                    "request": "GET /tasks/v1/users/@me/lists"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.",
                "discover": "https://tasksmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.",
                        "Select Web application as the application type and enter a name.",
                        "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}",
                        "Check that \"Use this client for an AI-powered agent\" is selected.",
                        "Choose Create and copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "api_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Google Cloud OAuth app",
                "permissions": "Acts as the Google account that signs in, within the Tasks scopes granted: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks).",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/tasks",
                    "https://www.googleapis.com/auth/tasks.readonly"
                ],
                "client": {
                    "setup": [
                        "Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.",
                        "Select the Web application application type.",
                        "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://workspace.google.com/products/tasks/",
                    "https://developers.google.com/workspace/tasks"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/tasks/guides/configure-mcp-server",
                    "https://developers.google.com/workspace/guides/configure-mcp-servers",
                    "https://tasksmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://tasks.googleapis.com/$discovery/rest?version=v1",
                    "https://www.googleapis.com/discovery/v1/apis?preferred=true"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server"
                ]
            }
        }
    }
};
