declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-planner";
    readonly name: "Microsoft Planner";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly settings: readonly [{
            readonly id: "plan_id";
            readonly label: "Planner plan ID";
            readonly placeholder: "AbCdEfGhIjKlMnOpQrStUvWx0123";
            readonly pattern: "^[A-Za-z0-9._~-]{28}$";
            readonly help: "Copy the 28-character, case-sensitive ID returned by Microsoft Graph for the plan. Enter the ID alone.";
        }];
        readonly credentials: {
            readonly entra_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft Entra app";
                readonly authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["https://graph.microsoft.com/Tasks.Read"];
                readonly permissions: "Delegated Tasks.Read for a work or school account with access to the selected Planner plan. The scope can read tasks and task lists available to that user, including shared tasks. Personal Microsoft accounts are unsupported for this route.";
                readonly client: {
                    readonly setup: readonly ["Register a web app for organizational accounts in Microsoft Entra and add the delegated Microsoft Graph Tasks.Read permission. Obtain consent in the organization that has the plan.", "Register the exact Web redirect URI: {redirect_url}", "Use the plan tenant's authority in the host for single-tenant apps or guest sign-in to that tenant."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com/v1.0";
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
                    readonly request: "GET /planner/plans/{plan_id}";
                    readonly response_fields: readonly ["id", "title"];
                };
                readonly actions: readonly [{
                    readonly name: "get_planner_plan";
                    readonly request: "GET /planner/plans/{plan_id}";
                    readonly summary: "Read one configured plan's ID, title, creation time, creator and container metadata. Individual tasks and plan details use separate routes.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/auth-v2-user", "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow", "https://login.microsoftonline.com/organizations/v2.0/.well-known/openid-configuration"];
                readonly quote: "https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/permissions-reference#tasksread", "https://learn.microsoft.com/en-us/graph/api/plannerplan-get?view=graph-rest-1.0"];
                readonly quote: "Allows the app to read the signed-in user's tasks and task lists, including any shared with the user.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/plannerplan-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/plannerplan?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/planner-identifiers-disclaimer?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/planner-overview?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/planner/planner-for-admins"];
                readonly quote: "Bearer {token}. Required.";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/microsoftgraph/msgraph-metadata/master/apis.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description", "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/quickstart/foundry", "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference", "https://workiq.svc.cloud.microsoft/.well-known/oauth-protected-resource/mcp"];
                readonly quote: "api://workiq.svc.cloud.microsoft/WorkIQAgent.Ask offline_access";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/change-notifications-overview", "https://learn.microsoft.com/en-us/connectors/planner/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.microsoft_planner_owner_plan_receipt";
            readonly detail: "The commercial Graph request for Microsoft's documented example returned HTTP 401 with InvalidAuthenticationToken. The receipt describes a plan and cannot identify the signed-in account. A live delegated success requires access to an eligible plan in the owner's tenant. The Graph reference supports basic plans, now called unified plans in current Planner guidance, and excludes legacy premium plans. The separate beta plans_v2 contract remains outside this route. This route is distinct from Microsoft To Do's personal task lists.";
        }, {
            readonly surface: "api";
            readonly needs: "api.microsoft_planner_product_action_projection";
            readonly detail: "The named SDK action requests one owner-configured plan. The guided product OpenAPI action does not project settings-bound paths. Microsoft's full Graph OpenAPI contains other workloads and writes. This definition covers the commercial endpoint and delegated grant. National clouds and application-only Tasks.Read.All use separate qualifications.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.microsoft_planner_catalog_setup";
            readonly detail: "The guided catalog API connection currently accepts key-based credentials. The SDK request takes a delegated token acquired by the host in the appropriate Entra tenant. Tenant consent and the host's authorize and token exchange remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.microsoft_planner_work_iq_owner_access";
            readonly detail: "Microsoft documents Planner MCP in Work IQ and requires Microsoft 365 Copilot licensing and administrator consent. Anonymous initialization at https://workiq.svc.cloud.microsoft/mcp returned HTTP 401. Its metadata lists Microsoft Entra and WorkIQAgent.Ask, distinct from the Graph read scope. Work IQ exposes multiple Microsoft 365 workloads and tenant policy can enable mutations. A Planner-only owner grant and authorized tool discovery remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.microsoft_planner_native_delivery";
            readonly detail: "Microsoft's Planner connector exposes task triggers through Power Automate. Planner is absent from the Graph change-notification resource list. A direct Planner callback, delivery proof, and subscription lifecycle remain unverified.";
        }];
    };
};
export default _default;
