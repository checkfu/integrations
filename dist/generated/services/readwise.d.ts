declare const _default: {
    readonly format: 1;
    readonly id: "readwise";
    readonly name: "Readwise";
    readonly reference: {
        readonly domain: "readwise.io";
        readonly categories: readonly ["documents", "productivity"];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Readwise";
                readonly permissions: "Choose the access granted to your Readwise library and Reader documents during consent.";
                readonly discover: "https://mcp2.readwise.io/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp2.readwise.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.readwise.io/tools/mcp", "https://mcp2.readwise.io/.well-known/oauth-protected-resource/mcp", "https://readwise.io/.well-known/oauth-authorization-server/o"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_oauth_tool_listing";
            readonly detail: "The server publishes the expected audience and dynamic registration issuer. Verify consent and tool listing with a Readwise account.";
        }];
    };
};
export default _default;
