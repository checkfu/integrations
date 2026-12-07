export default {
    "format": 1,
    "id": "firebase",
    "name": "Firebase",
    "reference": {
        "domain": "firebase.google.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Firebase project ID",
                "placeholder": "my-firebase-project",
                "help": "Enter the project ID shown in Project settings in the Firebase console."
            }
        ],
        "credentials": {
            "management_oauth": {
                "type": "oauth",
                "label": "Sign in with your Google OAuth client",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/firebase.readonly"
                ],
                "permissions": "Read Firebase data and settings within the signed-in user's IAM permissions. The check reads project metadata and the action lists registered web apps.",
                "client": {
                    "setup": [
                        "Enable the Firebase Management API for your Google Cloud project and create a Web application OAuth client.",
                        "Register this authorized redirect URI: {redirect_url}",
                        "Use a Google Account with firebase.projects.get and firebase.clients.list on the selected project."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "discovery",
                "description": "https://firebase.googleapis.com/$discovery/rest?version=v1beta1",
                "base_url": "https://firebase.googleapis.com",
                "accepts": [
                    {
                        "credential": "management_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1beta1/projects/{project_id}?fields=projectId",
                    "account": "{projectId}"
                },
                "actions": [
                    {
                        "name": "list_one_web_app",
                        "request": "GET /v1beta1/projects/{project_id}/webApps?pageSize=1&fields=apps(appId,displayName)",
                        "summary": "Read the ID and display name of up to one active web app registered in the selected Firebase project."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi",
                    "https://firebase.google.com/docs/projects/api/workflow_set-up-and-manage-project",
                    "https://firebase.google.com/docs/projects/iam/permissions"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://firebase.google.com/docs/reference/firebase-management/rest",
                    "https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects/get",
                    "https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps/list",
                    "https://firebase.googleapis.com/$discovery/rest?version=v1beta1"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://firebase.google.com/docs/ai-assistance/mcp-server",
                    "https://firebase.google.com/docs/reference/sql-connect/mcp"
                ],
                "quote": "using the same user credentials that authorize the Firebase CLI"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/eventarc/standard/docs/run/route-trigger-firebase-alerts",
                    "https://firebase.google.com/docs/functions/alert-events"
                ],
                "quote": "you must associate your trigger with a service account that has the roles/run.invoker role"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.google_discovery_import",
                "detail": "Firebase Management publishes a Google Discovery document. The catalog exposes the sourced read requests directly."
            },
            {
                "surface": "mcp",
                "needs": "mcp.local_process",
                "detail": "The Firebase MCP server runs over local stdio from firebase-tools and uses Firebase CLI or Application Default Credentials."
            },
            {
                "surface": "mcp",
                "needs": "mcp.firebase_sql_connect_preview",
                "detail": "Firebase SQL Connect separately documents an experimental remote MCP endpoint that requires project enablement and authorized access."
            },
            {
                "surface": "events",
                "needs": "events.eventarc_delivery",
                "detail": "Firebase Alerts can reach Cloud Run through an Eventarc trigger or invoke a deployed Cloud Function. These routes require a configured Google Cloud receiver or custom forwarding before delivery to an external endpoint."
            }
        ]
    }
};
