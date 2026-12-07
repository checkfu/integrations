declare const _default: {
    readonly name: "Netlify";
    readonly mcp: {
        readonly url: "https://mcp.netlify.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Netlify";
            readonly permissions: "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.netlify.com/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Netlify";
    readonly mcp: {
        readonly url: "https://mcp.netlify.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
