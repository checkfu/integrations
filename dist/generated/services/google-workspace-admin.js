export default {
    "format": 1,
    "id": "google-workspace-admin",
    "name": "Google Workspace Admin",
    "reference": {
        "domain": "google.com",
        "categories": [
            "authentication"
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in with your Google OAuth client",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/admin.directory.user.readonly"
                ],
                "permissions": "Reads Directory users and aliases within the Workspace administrator's privileges. Use a delegated admin with Users Read access for the organizational units you intend to read.",
                "client": {
                    "setup": [
                        "Enable the Admin SDK API in your Google Cloud project. Configure Google Auth Platform consent and add the Directory users read-only scope.",
                        "Select Internal for use inside your organization when available. For External testing, add the administrators who will sign in as test users. Google may require verification for public apps, and Workspace app access policy can restrict the client.",
                        "Create a Web application OAuth client and register this exact authorized redirect URI: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "discovery",
                "description": "https://admin.googleapis.com/$discovery/rest?version=directory_v1",
                "base_url": "https://admin.googleapis.com",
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
                    "request": "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=1&fields=kind",
                    "expect": {
                        "kind": [
                            "admin#directory#users",
                            "directory#users"
                        ]
                    }
                },
                "actions": [
                    {
                        "name": "list_directory_users",
                        "request": "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=5&fields=users(id,primaryEmail)",
                        "summary": "Read the IDs and primary email addresses of up to five users visible to the connected Workspace admin."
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
            "oauth_token": {
                "read": "2026-12-07",
                "from": [
                    "https://accounts.google.com/.well-known/openid-configuration"
                ],
                "quote": "https://oauth2.googleapis.com/token"
            },
            "oauth_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://developers.google.com/workspace/guides/create-credentials",
                    "https://developers.google.com/workspace/guides/configure-oauth-consent",
                    "https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data"
                ],
                "quote": "The value must exactly match one of the authorized redirect URIs"
            },
            "directory_scope": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/admin/directory/v1/guides/authorizing"
                ],
                "quote": "Scope for only retrieving users or user aliases."
            },
            "delegated_admin": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/admin/directory/v1/guides/manage-roles",
                    "https://knowledge.workspace.google.com/admin/users/administrator-privilege-definitions"
                ],
                "quote": "USERS_RETRIEVE + ORGANIZATION_UNITS_RETRIEVE"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/admin/directory/reference/rest",
                    "https://developers.google.com/workspace/admin/directory/reference/rest/v1/users/list",
                    "https://developers.google.com/workspace/admin/directory/v1/guides/manage-users",
                    "https://developers.google.com/workspace/admin/directory/v1/guides/performance",
                    "https://admin.googleapis.com/$discovery/rest?version=directory_v1"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/admin/directory/v1/guides/push",
                    "https://developers.google.com/workspace/admin/directory/reference/rest/v1/users/watch",
                    "https://developers.google.com/workspace/admin/directory/reference/rest/v1/channels/stop"
                ],
                "quote": "The token is included in the X-Goog-Channel-Token HTTP header"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/guides/configure-mcp-servers#supported-products"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.discovery_import",
                "detail": "Google publishes a Directory Discovery document. The exact document is rejected by the OpenAPI importer, which requires OpenAPI 3.0 or 3.1."
            },
            {
                "surface": "events",
                "needs": "events.directory_watch_lifecycle",
                "detail": "The Directory users.watch route creates a channel for a user event. Google echoes a supplied channel token, sends an initial sync notification, and requires a new channel before expiry. The token is shared proof and does not sign the notification bytes. The stop route differs between the REST reference and Discovery, and a tenant-checked channel lifecycle remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "Google's Workspace MCP catalog lists the People API. An Admin SDK Directory MCP endpoint remains unverified."
            }
        ]
    }
};
