declare const _default: {
    readonly name: "seven";
    readonly mcp: {
        readonly url: "https://mcp.seven.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to seven MCP";
            readonly permissions: "The hosted MCP can use the seven account scopes approved during sign-in.";
            readonly discover: "https://mcp.seven.io/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "seven";
    readonly mcp: {
        readonly url: "https://mcp.seven.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
