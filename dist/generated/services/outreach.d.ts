declare const _default: {
    readonly format: 1;
    readonly id: "outreach";
    readonly name: "Outreach";
    readonly reference: {
        readonly domain: "outreach.io";
        readonly categories: readonly ["sales"];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Outreach";
                readonly permissions: "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.";
                readonly discover: "https://api.outreach.io/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.outreach.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.outreach.io/mcp-server/authentication", "https://support.outreach.io/support/solutions/articles/159000425158-outreach-mcp-server-overview", "https://api.outreach.io/.well-known/oauth-protected-resource", "https://api.outreach.io/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_oauth_tool_listing";
            readonly detail: "Anonymous initialize returned a Bearer resource challenge. Discovery advertises the MCP audience, dynamic registration and S256. Verify consent and authenticated tool listing with an organization that has enabled MCP.";
        }];
    };
};
export default _default;
