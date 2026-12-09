declare const _default: {
    readonly format: 1;
    readonly id: "smartsuite";
    readonly name: "SmartSuite";
    readonly reference: {
        readonly domain: "smartsuite.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Workspace ID";
            readonly placeholder: "sv25cxf2";
            readonly pattern: "^[A-Za-z0-9]{8}$";
            readonly help: "Copy the eight characters after app.smartsuite.com in the workspace URL.";
        }, {
            readonly id: "solution_id";
            readonly label: "Solution ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Copy the solution ID from the workspace URL.";
        }];
        readonly credentials: {
            readonly workspace_key: {
                readonly type: "secret";
                readonly label: "SmartSuite API key";
                readonly permissions: "Acts with the permissions of the workspace member who issued the key.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Open the member profile and copy its API token.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to SmartSuite MCP";
                readonly permissions: "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions.";
                readonly discover: "https://app.smartsuite.com/v1/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.smartsuite.com/docs/solution-data/solutions/get-solution";
                readonly base_url: "https://app.smartsuite.com/api/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "ACCOUNT-ID": "{workspace_id}";
                };
                readonly accepts: readonly [{
                    readonly credential: "workspace_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /solutions/{solution_id}/";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_solution";
                    readonly request: "GET /solutions/{solution_id}/";
                    readonly summary: "Read details for the selected Solution in the specified workspace.";
                }];
            };
            readonly mcp: {
                readonly url: "https://app.smartsuite.com/v1/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.smartsuite.com/docs/authentication"];
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.smartsuite.com/docs/intro", "https://developers.smartsuite.com/docs/solution-data/solutions/get-solution"];
                readonly quote: "Retrieves a single Solution.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.smartsuite.com/docs/ai/mcp/other", "https://app.smartsuite.com/.well-known/oauth-protected-resource/v1/mcp", "https://app.smartsuite.com/authentication/oauth/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.smartsuite_owner_solution";
            readonly detail: "Check the selected Solution with a permitted key and matching workspace header in an owner account.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.smartsuite_owner_consent";
            readonly detail: "Anonymous initialize challenged for OAuth. The first-party issuer advertised dynamic client registration and S256. Verify owner consent, an authorized read and revocation.";
        }, {
            readonly surface: "events";
            readonly needs: "events.smartsuite_authenticated_change_feed";
            readonly detail: "Verify the notification signature, binding to the saved registration and workspace, cursor semantics, expiration, and removal before enabling this feed.";
        }];
    };
};
export default _default;
