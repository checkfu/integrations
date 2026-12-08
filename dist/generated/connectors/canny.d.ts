declare const _default: {
    readonly name: "Canny";
    readonly mcp: {
        readonly url: "https://api.canny.io/api/mcp/v1";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Canny";
            readonly discover: "https://api.canny.io/api/mcp/v1";
            readonly registration: "dynamic";
            readonly permissions: "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.";
            readonly client: {
                readonly setup: readonly ["Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.", "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Canny";
    readonly mcp: {
        readonly url: "https://api.canny.io/api/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
