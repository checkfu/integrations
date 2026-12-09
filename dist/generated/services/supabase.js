export default {
    "format": 1,
    "id": "supabase",
    "name": "Supabase",
    "reference": {
        "domain": "supabase.com",
        "categories": [
            "databases"
        ],
        "surfaces": {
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
            "api": {
                "type": "openapi",
                "description": "https://api.supabase.com/api/v1-json",
                "document_operations": [
                    "v1_get_profile"
                ],
                "base_url": "https://api.supabase.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "own_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/organizations"
                }
            }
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
            },
            "own_app": {
                "type": "oauth",
                "label": "Sign in with your own Supabase OAuth app",
                "permissions": "Access to the Supabase Management API as the person who signs in, within the scopes chosen when the OAuth app was created. Revoking access ends the app's tokens.",
                "authorization_url": "https://api.supabase.com/v1/oauth/authorize",
                "token_url": "https://api.supabase.com/v1/oauth/token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In the Supabase dashboard, open your organization's settings and its OAuth Apps tab.",
                        "Choose Add application, fill in the details and choose the scopes the app needs.",
                        "Enter this as the redirect URI: {redirect_url}",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://supabase.com",
                    "https://supabase.com/brand"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://supabase.com/docs/guides/ai-tools/mcp",
                    "https://supabase.com/docs/guides/integrations/build-a-supabase-oauth-integration",
                    "https://supabase.com/docs/reference/api/introduction"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://supabase.com/docs/guides/ai-tools/mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://supabase.com/docs/reference/api/introduction",
                    "https://api.supabase.com/api/v1-json"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://supabase.com/docs/guides/database/webhooks"
                ]
            }
        }
    }
};
