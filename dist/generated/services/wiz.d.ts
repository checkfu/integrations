declare const _default: {
    readonly format: 1;
    readonly id: "wiz";
    readonly name: "Wiz";
    readonly reference: {
        readonly domain: "wiz.io";
        readonly categories: readonly ["infrastructure", "monitoring"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://docs.wiz.io/docs/set-up-wiz-mcp-server";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.wiz.io/blog/introducing-mcp-server-for-wiz", "https://www.wiz.io/blog/wiz-mcp-server-now-available-in-the-new-aws-marketplace-ai-agents-and-tools-categ"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_tenant_setup";
            readonly detail: "Wiz documents customer-managed setup in its integration portal. Obtain the supported transport, endpoint and credentials from an authorized tenant before offering MCP setup.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_tenant_graphql_receipt";
            readonly detail: "Obtain the GraphQL endpoint, supported tenant authentication and a bounded read example from an authorized tenant before enabling requests.";
        }];
    };
};
export default _default;
