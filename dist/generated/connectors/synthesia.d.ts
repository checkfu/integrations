declare const _default: {
    readonly name: "Synthesia";
    readonly mcp: {
        readonly url: "https://mcp.synthesia.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Synthesia MCP";
            readonly permissions: "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting.";
            readonly discover: "https://mcp.synthesia.io/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Synthesia";
    readonly mcp: {
        readonly url: "https://mcp.synthesia.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
