declare const _default: {
    readonly format: 1;
    readonly id: "respond-io";
    readonly name: "Respond.io";
    readonly reference: {
        readonly domain: "respond.io";
        readonly categories: readonly ["customer-support", "communications"];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Respond.io";
                readonly permissions: "Authorize one workspace. The hosted server uses the signed-in user's workspace role.";
                readonly discover: "https://mcp.respond.io/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.respond.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://respond.io/help/integrations/model-context-protocol-mcp", "https://mcp.respond.io/.well-known/oauth-protected-resource", "https://oauth.respond.io/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_oauth_tool_listing";
            readonly detail: "Anonymous initialize returned a Bearer resource challenge. The issuer advertises S256 and dynamic registration. Verify authorization and tool listing for a selected workspace.";
        }];
    };
};
export default _default;
