declare const _default: {
    readonly format: 1;
    readonly id: "firebase";
    readonly name: "Firebase";
    readonly reference: {
        readonly domain: "firebase.google.com";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Firebase project ID";
            readonly placeholder: "my-firebase-project";
            readonly help: "Enter the project ID shown in Project settings in the Firebase console.";
        }];
        readonly credentials: {
            readonly management_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google OAuth client";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/firebase.readonly"];
                readonly permissions: "Read Firebase data and settings within the signed-in user's IAM permissions. The check reads project metadata and the action lists registered web apps.";
                readonly client: {
                    readonly setup: readonly ["Enable the Firebase Management API for your Google Cloud project and create a Web application OAuth client.", "Register this authorized redirect URI: {redirect_url}", "Use a Google Account with firebase.projects.get and firebase.clients.list on the selected project."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://firebase.googleapis.com/$discovery/rest?version=v1beta1";
                readonly base_url: "https://firebase.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "management_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1beta1/projects/{project_id}?fields=projectId";
                    readonly account: "{projectId}";
                };
                readonly actions: readonly [{
                    readonly name: "list_one_web_app";
                    readonly request: "GET /v1beta1/projects/{project_id}/webApps?pageSize=1&fields=apps(appId,displayName)";
                    readonly summary: "Read the ID and display name of up to one active web app registered in the selected Firebase project.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi", "https://firebase.google.com/docs/projects/api/workflow_set-up-and-manage-project", "https://firebase.google.com/docs/projects/iam/permissions"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://firebase.google.com/docs/reference/firebase-management/rest", "https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects/get", "https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.webApps/list", "https://firebase.googleapis.com/$discovery/rest?version=v1beta1"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://firebase.google.com/docs/ai-assistance/mcp-server", "https://firebase.google.com/docs/reference/sql-connect/mcp"];
                readonly quote: "using the same user credentials that authorize the Firebase CLI";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/eventarc/standard/docs/run/route-trigger-firebase-alerts", "https://firebase.google.com/docs/functions/alert-events"];
                readonly quote: "you must associate your trigger with a service account that has the roles/run.invoker role";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.google_discovery_import";
            readonly detail: "Firebase Management publishes a Google Discovery document. The catalog exposes the sourced read requests directly.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.local_process";
            readonly detail: "The Firebase MCP server runs over local stdio from firebase-tools and uses Firebase CLI or Application Default Credentials.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.firebase_sql_connect_preview";
            readonly detail: "Firebase SQL Connect separately documents an experimental remote MCP endpoint that requires project enablement and authorized access.";
        }, {
            readonly surface: "events";
            readonly needs: "events.eventarc_delivery";
            readonly detail: "Firebase Alerts can reach Cloud Run through an Eventarc trigger or invoke a deployed Cloud Function. These routes require a configured Google Cloud receiver or custom forwarding before delivery to an external endpoint.";
        }];
    };
};
export default _default;
