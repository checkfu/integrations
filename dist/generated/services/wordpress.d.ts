declare const _default: {
    readonly format: 1;
    readonly id: "wordpress";
    readonly name: "WordPress.com";
    readonly reference: {
        readonly domain: "wordpress.com";
        readonly categories: readonly ["website-builder"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://public-api.wordpress.com";
                readonly accepts: readonly [{
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /rest/v1.1/me";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with WordPress.com";
                readonly permissions: "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.";
                readonly registration: "dynamic";
                readonly discover: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your WordPress.com application";
                readonly permissions: "What the person approves for the owner's application: posts, media and the sites they allow. Access tokens expire after two weeks and WordPress.com documents no renewal key, so the person signs in again. This sign-in works on the API only.";
                readonly authorization_url: "https://public-api.wordpress.com/oauth2/authorize";
                readonly token_url: "https://public-api.wordpress.com/oauth2/token";
                readonly client: {
                    readonly setup: readonly ["Register an application in the WordPress.com Applications Manager (developer.wordpress.com/apps).", "Add this as its redirect URL: {redirect_url}", "Copy the client ID and the client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://wordpress.com", "https://wordpress.com/press/", "https://automattic.com/tos/", "https://developer.wordpress.com/docs/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.wordpress.com/docs/mcp/", "https://developer.wordpress.com/docs/mcp/connect-custom-mcp-client/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.wordpress.com/docs/mcp/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.wordpress.com/docs/api/getting-started/", "https://developer.wordpress.com/docs/api/rest-api-reference/", "https://developer.wordpress.com/docs/api/oauth2/"];
            };
        };
    };
};
export default _default;
