declare const _default: {
    readonly format: 1;
    readonly id: "prismic";
    readonly name: "Prismic";
    readonly reference: {
        readonly domain: "prismic.io";
        readonly categories: readonly ["cms"];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Prismic";
                readonly permissions: "Access follows the signed-in user's repository memberships and roles.";
                readonly discover: "https://mcp.prismic.io/mcp";
                readonly registration: "dynamic";
            };
            readonly machine_token: {
                readonly type: "secret";
                readonly label: "Prismic machine user token";
                readonly permissions: "Access follows the machine user's role in the repository for which support has been enabled.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Machine user token";
                    readonly secret: true;
                    readonly help: "Have a repository administrator enable non-interactive access and create a machine user token.";
                }];
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.prismic.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "machine_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://prismic.io/docs/mcp", "https://mcp.prismic.io/.well-known/oauth-protected-resource/mcp", "https://mcp.prismic.io/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.owner_oauth_tool_listing";
            readonly detail: "Anonymous initialization returned a 401 Bearer challenge with matching protected-resource metadata. The authorization server advertises dynamic registration and S256. Verify owner consent and authenticated tool listing with a repository account. Machine access requires a separately enabled repository and an owner-issued token.";
        }];
    };
};
export default _default;
