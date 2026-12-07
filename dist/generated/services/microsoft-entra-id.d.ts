declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-entra-id";
    readonly name: "Microsoft Entra ID";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["authentication"];
        readonly credentials: {
            readonly graph_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft work or school account";
                readonly authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["https://graph.microsoft.com/User.Read", "offline_access"];
                readonly permissions: "Read the signed-in user's profile and their directory relationships.";
                readonly client: {
                    readonly setup: readonly ["Register a web application in Microsoft Entra. Set Supported account types to Accounts in any Microsoft Entra directory.", "Add the Microsoft Graph delegated User.Read permission.", "Register this Web redirect URI: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com";
                readonly accepts: readonly [{
                    readonly credential: "graph_sign_in";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1.0/me?$select=id,displayName";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "read_signed_in_profile";
                    readonly request: "GET /v1.0/me?$select=id,displayName";
                    readonly summary: "Read the name and directory ID of the signed-in user.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow", "https://learn.microsoft.com/en-us/entra/identity-platform/howto-convert-app-to-be-multi-tenant", "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"];
                readonly quote: "Bearer {token}. Required.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/mcp-server/get-started"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0#permissions"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.it_admin_consent";
            readonly detail: "Microsoft MCP Server for IT Admins has its own audience and requires separately consented delegated permissions.";
        }, {
            readonly surface: "events";
            readonly needs: "events.graph_subscription";
            readonly detail: "Directory user change notifications need User.Read.All and subscription lifecycle handling.";
        }];
    };
};
export default _default;
