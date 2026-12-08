declare const _default: {
    readonly format: 1;
    readonly id: "google-groups";
    readonly name: "Google Groups";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "group_id";
            readonly label: "Google Workspace group ID";
            readonly pattern: "^[A-Za-z0-9]{1,128}$";
            readonly placeholder: "01a2b3c4d5";
            readonly help: "Use the group's unique Directory API ID.";
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Google Workspace OAuth access token";
                readonly permissions: "Use a delegated Workspace administrator whose token has the admin.directory.group.readonly scope and permission to read the configured group.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://admin.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /admin/directory/v1/groups/{group_id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_group";
                    readonly request: "GET /admin/directory/v1/groups/{group_id}";
                    readonly summary: "Read the configured group's properties, including its name, email, description, aliases and direct member count.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/admin/directory/reference/rest/v1/groups/get", "https://developers.google.com/workspace/admin/directory/reference/rest/v1/groups", "https://developers.google.com/workspace/admin/directory/v1/guides/authorizing"];
                readonly quote: "https://www.googleapis.com/auth/admin.directory.group.readonly";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.google_groups_owner_read";
            readonly detail: "Verify the Directory API read with an authorized Workspace administrator and a known group.";
        }];
    };
};
export default _default;
