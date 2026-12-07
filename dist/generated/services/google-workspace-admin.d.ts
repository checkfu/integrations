declare const _default: {
    readonly format: 1;
    readonly id: "google-workspace-admin";
    readonly name: "Google Workspace Admin";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["authentication"];
        readonly credentials: {
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google OAuth client";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/admin.directory.user.readonly"];
                readonly permissions: "Reads Directory users and aliases within the Workspace administrator's privileges. Use a delegated admin with Users Read access for the organizational units you intend to read.";
                readonly client: {
                    readonly setup: readonly ["Enable the Admin SDK API in your Google Cloud project. Configure Google Auth Platform consent and add the Directory users read-only scope.", "Select Internal for use inside your organization when available. For External testing, add the administrators who will sign in as test users. Google may require verification for public apps, and Workspace app access policy can restrict the client.", "Create a Web application OAuth client and register this exact authorized redirect URI: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://admin.googleapis.com/$discovery/rest?version=directory_v1";
                readonly base_url: "https://admin.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=1&fields=kind";
                    readonly expect: {
                        readonly kind: readonly ["admin#directory#users", "directory#users"];
                    };
                };
                readonly actions: readonly [{
                    readonly name: "list_directory_users";
                    readonly request: "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=5&fields=users(id,primaryEmail)";
                    readonly summary: "Read the IDs and primary email addresses of up to five users visible to the connected Workspace admin.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly oauth_token: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://accounts.google.com/.well-known/openid-configuration"];
                readonly quote: "https://oauth2.googleapis.com/token";
            };
            readonly oauth_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server", "https://developers.google.com/workspace/guides/create-credentials", "https://developers.google.com/workspace/guides/configure-oauth-consent", "https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data"];
                readonly quote: "The value must exactly match one of the authorized redirect URIs";
            };
            readonly directory_scope: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/admin/directory/v1/guides/authorizing"];
                readonly quote: "Scope for only retrieving users or user aliases.";
            };
            readonly delegated_admin: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/admin/directory/v1/guides/manage-roles", "https://knowledge.workspace.google.com/admin/users/administrator-privilege-definitions"];
                readonly quote: "USERS_RETRIEVE + ORGANIZATION_UNITS_RETRIEVE";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/admin/directory/reference/rest", "https://developers.google.com/workspace/admin/directory/reference/rest/v1/users/list", "https://developers.google.com/workspace/admin/directory/v1/guides/manage-users", "https://developers.google.com/workspace/admin/directory/v1/guides/performance", "https://admin.googleapis.com/$discovery/rest?version=directory_v1"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/admin/directory/v1/guides/push", "https://developers.google.com/workspace/admin/directory/reference/rest/v1/users/watch", "https://developers.google.com/workspace/admin/directory/reference/rest/v1/channels/stop"];
                readonly quote: "The token is included in the X-Goog-Channel-Token HTTP header";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/guides/configure-mcp-servers#supported-products"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.discovery_import";
            readonly detail: "Google publishes a Directory Discovery document. The exact document is rejected by the OpenAPI importer, which requires OpenAPI 3.0 or 3.1.";
        }, {
            readonly surface: "events";
            readonly needs: "events.directory_watch_lifecycle";
            readonly detail: "The Directory users.watch route creates a channel for a user event. Google echoes a supplied channel token, sends an initial sync notification, and requires a new channel before expiry. The token is shared proof and does not sign the notification bytes. The stop route differs between the REST reference and Discovery, and a tenant-checked channel lifecycle remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "Google's Workspace MCP catalog lists the People API. An Admin SDK Directory MCP endpoint remains unverified.";
        }];
    };
};
export default _default;
