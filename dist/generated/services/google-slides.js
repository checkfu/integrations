export default {
    "format": 1,
    "id": "google-slides",
    "name": "Google Slides",
    "reference": {
        "domain": "google.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "settings": [
            {
                "id": "presentation_id",
                "label": "Google Slides presentation ID"
            }
        ],
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Slides MCP with your own OAuth client",
                "discover": "https://slidesmcp.googleapis.com/mcp/v1self",
                "registration": "pre_registered",
                "permissions": "Select the presentations.readonly scope for read-only access.",
                "client": {
                    "setup": [
                        "Enable the Google Slides MCP server and configure the OAuth consent screen.",
                        "Create a Web application client with this authorized redirect URI: {redirect_url}",
                        "Select Use this client for an AI-powered agent and copy the client ID and secret."
                    ]
                }
            },
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in to Google Slides",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/presentations.readonly"
                ],
                "permissions": "Read presentations the signed-in person can access.",
                "client": {
                    "setup": [
                        "Enable Google Slides API and create a web OAuth client in the project.",
                        "Register this authorized redirect URI: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://slidesmcp.googleapis.com/mcp/v1self",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            },
            "api": {
                "type": "discovery",
                "description": "https://slides.googleapis.com/$discovery/rest?version=v1",
                "base_url": "https://slides.googleapis.com",
                "accepts": [
                    {
                        "credential": "google_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/presentations/{presentation_id}?fields=presentationId",
                    "response_fields": [
                        "presentationId"
                    ]
                },
                "actions": [
                    {
                        "name": "get_presentation_title",
                        "request": "GET /v1/presentations/{presentation_id}?fields=presentationId,title",
                        "summary": "Read the title and ID of the configured presentation."
                    }
                ]
            }
        },
        "sources": {
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/slides/api/guides/configure-mcp-server#handle-user-approvals-with-form-elicitation",
                    "https://slidesmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1self",
                    "https://developers.google.com/workspace/slides/api/scopes"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/slides/api/reference/rest/v1/presentations/get",
                    "https://slides.googleapis.com/$discovery/rest?version=v1"
                ],
                "quote": "https://www.googleapis.com/auth/presentations.readonly"
            }
        }
    }
};
