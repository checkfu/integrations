declare const _default: {
    readonly format: 1;
    readonly id: "hightouch";
    readonly name: "Hightouch";
    readonly reference: {
        readonly domain: "hightouch.com";
        readonly categories: readonly ["analytics", "marketing"];
        readonly settings: readonly [{
            readonly id: "sync_id";
            readonly label: "Sync ID";
            readonly pattern: "^[1-9][0-9]{0,14}$";
            readonly placeholder: "12345";
            readonly help: "Enter the numeric ID of a sync in the API key’s workspace.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Hightouch workspace API key";
                readonly permissions: "A workspace administrator creates the key. Scope it to a group with read access to the selected syncs.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.hightouch.com/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /syncs/{sync_id}";
                    readonly response_fields: readonly ["id", "workspaceId"];
                };
                readonly actions: readonly [{
                    readonly name: "get_sync";
                    readonly request: "GET /syncs/{sync_id}";
                    readonly summary: "Read the selected sync’s schedule, mapping configuration, creator and last editor metadata, and status.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.hightouch.com/api-reference", "https://docs.hightouch.com/api-reference/syncs/get-sync"];
                readonly quote: "The id of the workspace that the sync belongs to";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.hightouch.com/developer-tools/api-guide"];
                readonly quote: "Every API key belongs to one workspace.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.hightouch.com/ai-integrations/mcp", "https://docs.hightouch.com/ai-integrations/docs-mcp", "https://hightouch.com/blog/headless-hightouch"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.hightouch_owner_sync";
            readonly detail: "Verify one sync with a key limited to its workspace’s viewer group.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.hightouch_workspace_access";
            readonly detail: "The vendor enables the workspace MCP service through its account team. Verify its address and sign-in once a workspace is enabled. The public documentation server has different tools.";
        }];
    };
};
export default _default;
