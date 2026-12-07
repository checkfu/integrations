declare const _default: {
    readonly name: "Miro";
    readonly mcp: {
        readonly url: "https://mcp.miro.com/";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Miro";
            readonly permissions: "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.miro.com/";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Miro";
    readonly mcp: {
        readonly url: "https://mcp.miro.com/";
        readonly auth: readonly ["oauth"];
    };
};
