declare const _default: {
    readonly name: "Attio";
    readonly mcp: {
        readonly url: "https://mcp.attio.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Attio";
            readonly permissions: "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.attio.com/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Attio";
    readonly mcp: {
        readonly url: "https://mcp.attio.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
