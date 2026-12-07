declare const _default: {
    readonly name: "WordPress.com";
    readonly mcp: {
        readonly url: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with WordPress.com";
            readonly permissions: "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.";
            readonly registration: "dynamic";
            readonly discover: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "WordPress.com";
    readonly mcp: {
        readonly url: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
