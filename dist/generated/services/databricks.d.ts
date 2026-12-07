declare const _default: {
    readonly format: 1;
    readonly id: "databricks";
    readonly name: "Databricks";
    readonly reference: {
        readonly domain: "databricks.com";
        readonly categories: readonly ["analytics", "databases"];
        readonly settings: readonly [{
            readonly id: "workspace";
            readonly label: "Workspace host";
            readonly placeholder: "workspace.cloud.databricks.com";
            readonly pattern: "^(?:(?!accounts\\.)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.cloud\\.databricks\\.com|[0-9]+\\.[0-9]+\\.gcp\\.databricks\\.com|adb-[0-9]+\\.[0-9]+\\.azuredatabricks\\.net)$";
            readonly host: {
                readonly suffixes: readonly ["cloud.databricks.com", "gcp.databricks.com", "azuredatabricks.net"];
            };
        }];
        readonly credentials: {
            readonly workspace_token: {
                readonly type: "secret";
                readonly label: "Databricks workspace user access token";
                readonly permissions: "Use a short-lived token with workspace:read. Workspace object permissions still apply.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{workspace}";
                readonly accepts: readonly [{
                    readonly credential: "workspace_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/2.0/preview/scim/v2/Me?attributes=userName";
                    readonly account: "{userName}";
                };
                readonly actions: readonly [{
                    readonly name: "get_workspace_object_status";
                    readonly request: "GET /api/2.0/workspace/get-status?path={path}";
                    readonly summary: "Read the type and metadata of the workspace object at an absolute path.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.databricks.com/aws/en/workspace/workspace-details", "https://docs.databricks.com/gcp/en/security/network/front-end/front-end-private-connect", "https://learn.microsoft.com/en-us/azure/databricks/workspace/workspace-details"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.databricks.com/aws/en/dev-tools/auth/pat", "https://docs.databricks.com/aws/en/dev-tools/auth/scope-modifiers"];
                readonly quote: "Provide the new token from the response in the Authorization header of subsequent calls to Databricks REST APIs.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.databricks.com/api/scim/v1/me", "https://docs.databricks.com/api/workspace-files/v1/get-status"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.databricks.com/aws/en/agents/mcp-tools/databricks-sql", "https://developers.databricks.com/perspectives/what-is-the-best-mcp-server-for-giving-an-ai-coding-agent-access-to-a-data-and-ai-platform"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.databricks.com/aws/en/admin/workspace-settings/notification-destinations"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.workspace_configuration";
            readonly detail: "SQL MCP requires a feature-enabled workspace and resource grants. The separate public MCP endpoint only provides documentation.";
        }, {
            readonly surface: "events";
            readonly needs: "events.destination_auth";
            readonly detail: "An admin configures a notification destination with Basic or OAuth authentication, then associates that destination with a job.";
        }];
    };
};
export default _default;
