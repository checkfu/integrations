declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-power-bi";
    readonly name: "Microsoft Power BI";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Power BI workspace ID";
            readonly placeholder: "00000000-0000-0000-0000-000000000001";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the UUID of the existing Power BI workspace. The REST API calls this the group ID.";
        }];
        readonly credentials: {
            readonly entra_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft Entra app";
                readonly authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["https://analysis.windows.net/powerbi/api/Workspace.Read.All"];
                readonly permissions: "Delegated Power BI Service Workspace.Read.All can read workspaces available to the signed-in user. Use a work or school account that can access the intended workspace. Entra tenant consent policy applies.";
                readonly client: {
                    readonly setup: readonly ["Register a web app for organizational accounts in Microsoft Entra. Add the delegated Workspace.Read.All permission under Power BI Service.", "Register the exact Web redirect URI: {redirect_url}", "Obtain a Power BI Service access token in the tenant that hosts the workspace. Use that tenant's authority in the host for single-tenant apps or guest sign-in."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.powerbi.com/v1.0/myorg";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "entra_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /groups/{workspace_id}";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_workspace_metadata";
                    readonly request: "GET /groups/{workspace_id}";
                    readonly summary: "Read one configured workspace's ID, name, read-only and capacity status, plus storage and Azure Log Analytics references when present.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow", "https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration"];
                readonly quote: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/rest/api/power-bi/", "https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-group", "https://learn.microsoft.com/en-us/power-bi/developer/mcp/remote-mcp-server-external-clients"];
                readonly quote: "Workspace.Read.All or Workspace.ReadWrite.All";
            };
            readonly oauth_resource: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-bi/developer/mcp/remote-mcp-server-external-clients"];
                readonly quote: "Resource URI: https://analysis.windows.net/powerbi/api";
            };
            readonly bearer: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-bi/developer/embedded/troubleshoot-rest-api"];
                readonly quote: "Authorization: Bearer";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/power-bi/developer/mcp/mcp-servers-overview", "https://learn.microsoft.com/en-us/power-bi/developer/mcp/remote-mcp-server-external-clients", "https://api.fabric.microsoft.com/.well-known/oauth-protected-resource/v1/mcp/powerbi", "https://api.fabric.microsoft.com/.well-known/oauth-protected-resource/v1/mcp/powerbi/authoring"];
                readonly quote: "Users can use the Power BI Model Context Protocol server endpoint (preview).";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/connectors/powerbi/", "https://learn.microsoft.com/en-us/fabric/real-time-hub/create-streams-fabric-workspace-item-events"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.microsoft_power_bi_owner_workspace_receipt";
            readonly detail: "The documented sample workspace returned HTTP 403 with an empty body without a token. The positive receipt describes a workspace and cannot identify the signed-in user or the token's tenant. An owner-issued delegated token and successful read remain unverified. Power BI Embedded service principal profiles, Power BI Report Server, and Fabric REST have separate setup.";
        }, {
            readonly surface: "api";
            readonly needs: "api.microsoft_power_bi_product_action_projection";
            readonly detail: "The named SDK action reads one owner-configured workspace and exposes no report or semantic-model query. Settings-bound request paths are unavailable to the guided product OpenAPI projection. The wider Power BI REST reference lists administration, content changes, and embedding operations. No workspace-only first-party import document is qualified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.microsoft_power_bi_catalog_setup";
            readonly detail: "The guided catalog API connection currently accepts key-based credentials. The SDK request takes a host-acquired token for the Power BI Service resource, separate from Graph and Fabric audiences. The host's end-to-end tenant consent and exchange remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.microsoft_power_bi_owner_grant";
            readonly detail: "Anonymous initialization returned HTTP 401 for the hosted Consumption and Authoring servers at https://api.fabric.microsoft.com/v1/mcp/powerbi and https://api.fabric.microsoft.com/v1/mcp/powerbi/authoring. Both advertise the Fabric https://api.fabric.microsoft.com/.default scope in public metadata. Microsoft documents tenant enablement, a preregistered Entra app with its exact callback, and separate delegated Power BI permissions for each server. The Consumption setup includes dataset reads and ML model execution and the Authoring setup includes semantic-model writes. A restricted grant and authorized tool discovery remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.microsoft_power_bi_native_delivery";
            readonly detail: "Microsoft documents Power Automate triggers for Power BI alerts and goals, and separate Fabric workspace item streams with documented Power BI item limitations. A signed direct callback for the workspace metadata API and its registration lifecycle remain unverified.";
        }];
    };
};
export default _default;
