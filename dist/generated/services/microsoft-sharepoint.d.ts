declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-sharepoint";
    readonly name: "Microsoft SharePoint";
    readonly reference: {
        readonly domain: "sharepoint.com";
        readonly categories: readonly ["documents", "productivity"];
        readonly settings: readonly [{
            readonly id: "site_id";
            readonly label: "SharePoint site ID";
            readonly help: "Copy the site ID from Microsoft Graph, including the hostname and both GUIDs.";
        }];
        readonly credentials: {
            readonly graph_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft work or school account";
                readonly authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["https://graph.microsoft.com/Sites.Read.All", "offline_access"];
                readonly permissions: "Read site items that the signed-in person can access.";
                readonly client: {
                    readonly setup: readonly ["Register a web application in Microsoft Entra. Set Supported account types to Accounts in any Microsoft Entra directory.", "Add the delegated Microsoft Graph Sites.Read.All permission to your Microsoft Entra web application.", "Register this Web redirect URI: {redirect_url}"];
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
                    readonly request: "GET /v1.0/sites/{site_id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_site";
                    readonly request: "GET /v1.0/sites/{site_id}";
                    readonly summary: "Read metadata for the configured SharePoint site.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow", "https://learn.microsoft.com/en-us/entra/identity-platform/howto-convert-app-to-be-multi-tenant", "https://learn.microsoft.com/en-us/graph/api/site-get?view=graph-rest-1.0"];
                readonly quote: "Bearer {token}. Required.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/site-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/sharepoint/dev/apis/sharepoint-rest-graph"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0#permissions"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.work_iq_entitlement";
            readonly detail: "Microsoft Work IQ MCP requires a separate service audience, supported license, and tenant consent.";
        }, {
            readonly surface: "events";
            readonly needs: "events.graph_subscription";
            readonly detail: "Microsoft Graph supports SharePoint list subscriptions with Sites.Read.All. The receiver must validate the callback and renew subscriptions.";
        }];
    };
};
export default _default;
