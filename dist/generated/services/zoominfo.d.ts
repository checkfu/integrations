declare const _default: {
    readonly format: 1;
    readonly id: "zoominfo";
    readonly name: "ZoomInfo";
    readonly reference: {
        readonly domain: "zoominfo.com";
        readonly categories: readonly ["sales"];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to ZoomInfo";
                readonly permissions: "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements.";
                readonly discover: "https://mcp.zoominfo.com/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.zoominfo.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mcp.zoominfo.com/.well-known/oauth-protected-resource/mcp", "https://mcp.zoominfo.com/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_oauth_tool_listing";
            readonly detail: "Anonymous initialize returned a Bearer resource challenge and discovery advertises dynamic registration with S256. Verify consent, entitlement and tool listing with a ZoomInfo account.";
        }];
    };
};
export default _default;
