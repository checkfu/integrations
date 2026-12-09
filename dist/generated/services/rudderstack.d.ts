declare const _default: {
    readonly format: 1;
    readonly id: "rudderstack";
    readonly name: "RudderStack";
    readonly reference: {
        readonly domain: "rudderstack.com";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to RudderStack";
                readonly permissions: "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work.";
                readonly discover: "https://mcp.rudderstack.com/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.rudderstack.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.rudderstack.com/docs/ai-features/rudderstack-mcp/", "https://www.rudderstack.com/docs/ai-features/rudderstack-mcp/tool-reference/", "https://mcp.rudderstack.com/.well-known/oauth-protected-resource/mcp", "https://mcp.rudderstack.com/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_oauth_tool_listing";
            readonly detail: "Anonymous initialize returned the documented Bearer resource challenge. Public discovery returned a registration endpoint and S256. Verify browser consent and a tool list with a workspace member.";
        }];
    };
};
export default _default;
