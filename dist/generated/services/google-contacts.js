export default {
    "format": 1,
    "id": "google-contacts",
    "name": "Google Contacts",
    "reference": {
        "domain": "google.com",
        "categories": [
            "productivity"
        ],
        "credentials": {
            "contacts_oauth": {
                "type": "oauth",
                "label": "Sign in to Google Contacts",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/contacts.readonly"
                ],
                "permissions": "Read the signed-in person's Contacts.",
                "client": {
                    "setup": [
                        "Enable People API for the Google Cloud project, then create a Web application OAuth client.",
                        "Register this authorized redirect URI: {redirect_url}"
                    ]
                }
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your Google Cloud OAuth client",
                "discover": "https://people.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "permissions": "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.",
                "client": {
                    "setup": [
                        "Enable People API and the People MCP server for the project.",
                        "Create a web OAuth client and select Use this client for an AI-powered agent.",
                        "Register this authorized redirect URI: {redirect_url}",
                        "Select the scope https://www.googleapis.com/auth/contacts.readonly."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "discovery",
                "description": "https://people.googleapis.com/$discovery/rest?version=v1",
                "base_url": "https://people.googleapis.com",
                "accepts": [
                    {
                        "credential": "contacts_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/people/me/connections?pageSize=1&personFields=metadata&sources=READ_SOURCE_TYPE_CONTACT&fields=totalItems"
                },
                "actions": [
                    {
                        "name": "list_contacts",
                        "request": "GET /v1/people/me/connections?pageSize=10&personFields=names&sources=READ_SOURCE_TYPE_CONTACT",
                        "summary": "List names for up to ten contacts of the signed-in person."
                    }
                ]
            },
            "mcp": {
                "url": "https://people.googleapis.com/mcp/v1",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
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
                    "https://developers.google.com/people/api/rest/v1/people.connections/list",
                    "https://people.googleapis.com/$discovery/rest?version=v1"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/people/v1/configure-mcp-server",
                    "https://developers.google.com/people/api/mcp/tools_list/search_contacts",
                    "https://people.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"
                ],
                "quote": "Use this client for an AI-powered agent"
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.google_sync_tokens",
                "detail": "Contacts synchronization uses opaque paging and sync tokens, includes deletion records, and can require a full resynchronization."
            }
        ]
    }
};
