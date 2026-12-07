declare const _default: {
    readonly format: 1;
    readonly id: "harvest";
    readonly name: "Harvest";
    readonly reference: {
        readonly domain: "getharvest.com";
        readonly categories: readonly ["project-management", "productivity"];
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Harvest account ID";
            readonly pattern: "^[0-9]+$";
            readonly placeholder: "12345";
        }, {
            readonly id: "user_agent";
            readonly label: "Application contact";
            readonly help: "Enter an application name and a support email or website for the required User-Agent header.";
        }];
        readonly credentials: {
            readonly harvest_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with Harvest";
                readonly authorization_url: "https://id.getharvest.com/oauth2/authorize";
                readonly token_url: "https://id.getharvest.com/api/v2/oauth2/token";
                readonly client_auth: "client_secret_post";
                readonly permissions: "Access one account under the role held by the signed-in person.";
                readonly client: {
                    readonly setup: readonly ["Register a Harvest-only OAuth app with Multi Account disabled.", "Register this redirect URI: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.harvestapp.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "harvest_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "Harvest-Account-Id": "{account_id}";
                    readonly "User-Agent": "{user_agent}";
                };
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_active_project_assignments";
                    readonly request: "GET /users/me/project_assignments?per_page=20";
                    readonly summary: "List up to twenty active project assignments for the signed-in user.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.getharvest.com/api-v2/authentication-api/authentication/authentication/"];
                readonly quote: "https://id.getharvest.com/api/v2/oauth2/token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.getharvest.com/api-v2/introduction/overview/general/", "https://help.getharvest.com/api-v2/users-api/users/users/#retrieve-the-currently-authenticated-user", "https://help.getharvest.com/api-v2/users-api/users/project-assignments/#list-active-project-assignments-for-the-currently-authenticated-user"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.getharvest.com/api/v2/help_center/en-us/articles/46293697226381.json"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "oauth.application_user_agent";
            readonly detail: "Token exchange examples send the application User-Agent as well as API requests.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.client_registration";
            readonly detail: "Harvest documents an OAuth-protected MCP endpoint. Client registration remains to be verified.";
        }];
    };
};
export default _default;
